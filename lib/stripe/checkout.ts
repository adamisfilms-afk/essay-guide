import "server-only";
import { getStripe } from "@/lib/stripe/client";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentPrice, type ProductSlug } from "@/lib/pricing/schedule";

/** Query parameters carried through checkout for attribution. */
export const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "gclid",
  "fbclid",
] as const;

export function pickTrackingParams(params: URLSearchParams): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of TRACKING_PARAMS) {
    const value = params.get(key);
    if (value) out[key] = value.slice(0, 200);
  }
  return out;
}

const MIN_SESSION_MS = 31 * 60 * 1000; // Stripe minimum is 30 minutes
const MAX_SESSION_MS = 23 * 60 * 60 * 1000; // Stripe maximum is 24 hours

/**
 * Creates a Stripe Checkout Session for `slug` at the price that applies at
 * `now`, and returns its URL. The session expires when the price window ends
 * (or 31 minutes from now, if that is later — Stripe's minimum), so a sale
 * price can't be paid long after the sale closes.
 */
export async function createCheckoutForProduct(options: {
  slug: ProductSlug;
  now: Date;
  baseUrl: string;
  tracking: Record<string, string>;
}): Promise<string> {
  const { slug, now, baseUrl, tracking } = options;
  const price = getCurrentPrice(slug, now);

  const db = createAdminClient();
  const { data: product } = await db
    .from("products")
    .select("slug, name")
    .eq("slug", slug)
    .maybeSingle();

  // The price schedule decides what is for sale; the database row only has
  // to exist so the webhook can fulfil the order. (`active` is left alone so
  // older site versions that list active products aren't affected.)
  if (!product) {
    throw new Error(`Product ${slug} is missing from the database`);
  }

  const stripe = getStripe();
  const { data: prices } = await stripe.prices.list({
    lookup_keys: [price.lookupKey],
    active: true,
    limit: 1,
  });
  const stripePrice = prices[0];

  if (!stripePrice) {
    throw new Error(`No active Stripe price with lookup key ${price.lookupKey}`);
  }
  if (stripePrice.unit_amount !== price.amount || stripePrice.currency !== "aud") {
    throw new Error(
      `Stripe price ${stripePrice.id} (${stripePrice.unit_amount} ${stripePrice.currency}) ` +
        `does not match the schedule (${price.amount} aud) for ${price.lookupKey}`
    );
  }

  const nowMs = now.getTime();
  const realNowMs = Date.now();
  let expiresAtMs = realNowMs + MAX_SESSION_MS;
  if (price.endsAt) {
    const remaining = price.endsAt.getTime() - nowMs;
    expiresAtMs = realNowMs + Math.min(Math.max(remaining, MIN_SESSION_MS), MAX_SESSION_MS);
  }

  const trackingQuery = new URLSearchParams(tracking).toString();
  const withTracking = (path: string) =>
    trackingQuery ? `${path}${path.includes("?") ? "&" : "?"}${trackingQuery}` : path;

  const metadata = {
    product_slug: slug,
    price_lookup_key: price.lookupKey,
    ...tracking,
  };

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price: stripePrice.id, quantity: 1 }],
    // {CHECKOUT_SESSION_ID} must stay unencoded for Stripe to fill it in.
    success_url: withTracking(`${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`),
    cancel_url: `${withTracking(`${baseUrl}/`)}#pricing`,
    expires_at: Math.floor(expiresAtMs / 1000),
    metadata,
    allow_promotion_codes: true,
    payment_intent_data: {
      description: `The Essay Guide — ${product.name}`,
      metadata,
    },
  });

  if (!session.url) {
    throw new Error("Stripe returned a session without a URL");
  }
  return session.url;
}
