import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EssayUploadForm } from "@/app/checkout/success/essay-upload-form";
import { PurchaseTracker } from "@/components/analytics/purchase-tracker";

function formatAud(cents: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(cents / 100);
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const session = await getSession();
  const db = createAdminClient();

  const { data: order } = session_id
    ? await db
        .from("orders")
        .select("amount_aud_cents, status, products(slug, name, feedback_credits)")
        .eq("stripe_checkout_session_id", session_id)
        .maybeSingle()
    : { data: null };

  return (
    <section className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16 sm:py-24">
      {order && order.status === "paid" && session_id && order.products && (
        <PurchaseTracker
          transactionId={session_id}
          value={order.amount_aud_cents / 100}
          productSlug={order.products.slug}
          productName={order.products.name}
        />
      )}
      <h1 className="text-3xl text-ink-900">
        {order ? "You're all set!" : "Thanks for your purchase"}
      </h1>

      <Card className="flex flex-col gap-4 p-6 shadow-sm">
        {order ? (
          <div className="flex flex-col gap-1 text-sm text-ink-600">
            <p>
              <strong className="text-ink-900">
                {order.products?.name}
              </strong>
            </p>
            <p>{formatAud(order.amount_aud_cents)} &mdash; {order.status}</p>
          </div>
        ) : (
          <p className="text-sm text-ink-600">
            Order confirmation is on its way. If you just paid, this may take
            a few seconds to update.
          </p>
        )}

        <Button
          nativeButton={false}
          render={<Link href="/dashboard">Access your course &rarr;</Link>}
        />
      </Card>

      {(order?.products?.feedback_credits ?? 0) > 0 && session && (
        <Card className="flex flex-col gap-3 p-6 shadow-sm">
          <h2 className="text-lg text-ink-900">Upload your essay</h2>
          <p className="text-sm text-ink-600">
            Send us your essay now, or do it later from your dashboard.
          </p>
          <EssayUploadForm />
        </Card>
      )}
    </section>
  );
}
