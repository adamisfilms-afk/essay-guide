import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe/client";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendPurchaseConfirmationEmail } from "@/lib/email/resend";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const stripe = getStripe();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("[stripe webhook] signature verification failed", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const db = createAdminClient();

  // Idempotency: record the event id first; if it already exists, no-op.
  const { error: insertError } = await db
    .from("stripe_events")
    .insert({ event_id: event.id });

  if (insertError) {
    // Unique violation means we've already processed this event.
    return NextResponse.json({ received: true, duplicate: true });
  }

  if (event.type === "checkout.session.completed") {
    // Not derived from request headers — Stripe calls whatever URL the
    // webhook endpoint is registered with, which may not be the domain
    // customers actually see (e.g. the Vercel deployment alias).
    const baseUrl = process.env.SITE_URL ?? "https://theessayguide.com";
    await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session, baseUrl);
  }

  return NextResponse.json({ received: true });
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session, baseUrl: string) {
  const db = createAdminClient();
  const email = session.customer_details?.email?.trim().toLowerCase();
  const productSlug = session.metadata?.product_slug;

  if (!email || !productSlug) {
    console.error("[stripe webhook] missing email or product_slug on session", session.id);
    return;
  }

  const { data: product } = await db
    .from("products")
    .select("id, slug, name, feedback_credits, grants_mock_exam, grants_course, grants_live_workshop")
    .eq("slug", productSlug)
    .maybeSingle();

  if (!product) {
    console.error("[stripe webhook] unknown product slug", productSlug);
    return;
  }

  // Only the course tiers grant LMS access. Feedback-only/mock-exam
  // purchases are fulfilled entirely by email (reply-to-submit), so they
  // don't need a login account — only create one if the product warrants
  // it, or if the buyer already has an account for another reason.
  const grantsLmsAccess = product.grants_course;

  let { data: user } = await db
    .from("users")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (!user && grantsLmsAccess) {
    const { data: newUser, error: userError } = await db
      .from("users")
      .insert({ email, role: "student" })
      .select("id")
      .single();

    if (userError || !newUser) {
      console.error("[stripe webhook] failed to create user", userError);
      return;
    }
    user = newUser;
  }

  if (user && grantsLmsAccess) {
    // Don't clobber an existing entitlement's source (e.g. a migrated
    // student's first purchase shouldn't erase their 'migration' provenance).
    const { data: existingEntitlement } = await db
      .from("entitlements")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!existingEntitlement) {
      await db.from("entitlements").insert({ user_id: user.id, source: "purchase" });
    }
  }

  const { data: order } = await db
    .from("orders")
    .insert({
      user_id: user?.id ?? null,
      email,
      product_id: product.id,
      stripe_checkout_session_id: session.id,
      stripe_payment_intent_id:
        typeof session.payment_intent === "string" ? session.payment_intent : null,
      amount_aud_cents: session.amount_total ?? 0,
      status: "paid",
    })
    .select("id")
    .single();

  // Only tracked if the buyer has an account to view it against — new
  // feedback-only buyers submit by replying to the confirmation email
  // instead, so there's nothing to track in-app for them.
  if (user && product.feedback_credits > 0) {
    await db.from("feedback_credits").insert({
      user_id: user.id,
      order_id: order?.id ?? null,
      remaining: product.feedback_credits,
    });
  }

  await sendPurchaseConfirmationEmail(email, {
    productName: product.name,
    feedbackCredits: product.feedback_credits,
    grantsMockExam: product.grants_mock_exam,
    grantsLiveWorkshop: product.grants_live_workshop,
    loginUrl: user ? `${baseUrl}/login` : null,
  });
}
