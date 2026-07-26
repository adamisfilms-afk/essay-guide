"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getStripe } from "@/lib/stripe/client";
import { createAdminClient } from "@/lib/supabase/admin";

export async function createCheckoutSession(formData: FormData) {
  const slug = String(formData.get("slug") ?? "");

  const db = createAdminClient();
  const { data: product } = await db
    .from("products")
    .select("id, slug, name, stripe_price_id, active")
    .eq("slug", slug)
    .maybeSingle();

  if (!product || !product.active || !product.stripe_price_id) {
    redirect("/");
  }

  const h = await headers();
  const protocol = h.get("x-forwarded-proto") ?? "http";
  const baseUrl = `${protocol}://${h.get("host")}`;

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price: product.stripe_price_id, quantity: 1 }],
    success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: baseUrl,
    metadata: { product_slug: product.slug },
    allow_promotion_codes: true,
    payment_intent_data: {
      description: `The Essay Guide — ${product.name}`,
      metadata: { product_slug: product.slug },
    },
  });

  if (!session.url) {
    redirect("/");
  }

  redirect(session.url);
}
