/**
 * One-time provisioning of Stripe Products + Prices (test mode) for the 5
 * confirmed SKUs, writing the resulting price IDs back onto `products`.
 * Safe to re-run — skips products that already have a stripe_price_id.
 *
 * Usage:
 *   node --env-file=.env.local node_modules/.bin/tsx scripts/setup-stripe-products.ts
 */
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../lib/supabase/database.types";

async function main() {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!stripeKey || !supabaseUrl || !serviceRoleKey) {
    console.error("Missing STRIPE_SECRET_KEY, NEXT_PUBLIC_SUPABASE_URL, or SUPABASE_SERVICE_ROLE_KEY.");
    process.exit(1);
  }

  if (!stripeKey.startsWith("sk_test_")) {
    console.error("Refusing to run: STRIPE_SECRET_KEY is not a test-mode key (expected sk_test_...).");
    process.exit(1);
  }

  const stripe = new Stripe(stripeKey);
  const db = createClient<Database>(supabaseUrl, serviceRoleKey);

  const { data: products } = await db
    .from("products")
    .select("id, slug, name, price_aud_cents, active")
    .eq("active", true)
    .is("stripe_price_id", null);

  if (!products || products.length === 0) {
    console.log("No products need provisioning (all active products already have a stripe_price_id).");
    return;
  }

  for (const product of products) {
    console.log(`Creating Stripe product for "${product.name}" (${product.slug})...`);

    const stripeProduct = await stripe.products.create({ name: product.name });
    const price = await stripe.prices.create({
      product: stripeProduct.id,
      unit_amount: product.price_aud_cents,
      currency: "aud",
    });

    await db
      .from("products")
      .update({ stripe_price_id: price.id })
      .eq("id", product.id);

    console.log(`  -> price ${price.id}`);
  }

  console.log("Done.");
}

main();
