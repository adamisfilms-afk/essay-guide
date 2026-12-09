import { NextResponse, type NextRequest } from "next/server";
import { isProductSlug } from "@/lib/pricing/schedule";
import { getPricingNow } from "@/lib/pricing/now";
import { createCheckoutForProduct, pickTrackingParams } from "@/lib/stripe/checkout";

export const dynamic = "force-dynamic";

/**
 * Direct-checkout link: /buy/<slug>?utm_source=...
 * Sends the visitor straight to Stripe Checkout at whatever price applies
 * right now. The same URL works across every price window.
 */
export async function GET(request: NextRequest, ctx: RouteContext<"/buy/[slug]">) {
  const { slug } = await ctx.params;
  const url = request.nextUrl;
  const tracking = pickTrackingParams(url.searchParams);
  const backToPricing = new URL("/", url.origin);
  for (const [k, v] of Object.entries(tracking)) backToPricing.searchParams.set(k, v);
  backToPricing.hash = "pricing";

  if (!isProductSlug(slug)) {
    return NextResponse.redirect(backToPricing, 303);
  }

  try {
    const checkoutUrl = await createCheckoutForProduct({
      slug,
      now: getPricingNow(url.searchParams.get("pricing_now")),
      baseUrl: url.origin,
      tracking,
    });
    return NextResponse.redirect(checkoutUrl, 303);
  } catch (err) {
    console.error("[buy] checkout failed", slug, err);
    backToPricing.searchParams.set("checkout_error", "1");
    return NextResponse.redirect(backToPricing, 303);
  }
}
