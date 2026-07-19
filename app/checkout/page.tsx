import { createAdminClient } from "@/lib/supabase/admin";
import { createCheckoutSession } from "@/app/checkout/actions";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function formatAud(cents: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(cents / 100);
}

function formatName(name: string) {
  return name.replace(/—/g, "-");
}

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const db = createAdminClient();
  const { data: products } = await db
    .from("products")
    .select("slug, name, price_aud_cents, feedback_credits, grants_mock_exam, active")
    .eq("active", true)
    .order("price_aud_cents", { ascending: true });

  const course = (products ?? []).find((p) => p.slug === "course");
  const rest = (products ?? []).filter((p) => p.slug !== "course");
  const ordered = course ? [course, ...rest] : products ?? [];

  return (
    <section className="mx-auto flex max-w-[1120px] flex-col gap-8 px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl text-ink-900">Enrol &amp; add-ons</h1>
        <p className="text-lg text-ink-600">
          Any purchase grants full access to the LMS and community.
        </p>
        {error && (
          <p className="text-sm text-danger">
            Something went wrong starting checkout &mdash; please try again.
          </p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ordered.map((product) => {
          const isCourse = product.slug === "course";
          return (
            <Card
              key={product.slug}
              className={`flex flex-col gap-4 p-6 shadow-sm ${
                isCourse
                  ? "sm:col-span-2 lg:col-span-2 border-orange bg-orange-50 ring-2 ring-orange"
                  : ""
              }`}
            >
              {isCourse && (
                <span className="w-fit rounded-full bg-orange px-2.5 py-0.5 text-xs font-medium text-white">
                  Most popular
                </span>
              )}
              <div className="flex flex-col gap-1">
                <h2 className="text-xl text-ink-900">{formatName(product.name)}</h2>
                <p className="text-3xl text-brand-700">
                  {formatAud(product.price_aud_cents)}
                </p>
              </div>
              {product.feedback_credits > 0 && (
                <p className="text-sm text-ink-600">
                  {product.feedback_credits} essay feedback credit
                  {product.feedback_credits > 1 ? "s" : ""}
                </p>
              )}
              {product.grants_mock_exam && (
                <p className="text-sm text-ink-600">Includes a mock exam entry</p>
              )}
              <form action={createCheckoutSession} className="mt-auto">
                <input type="hidden" name="slug" value={product.slug} />
                <Button type="submit" size="lg" className="w-full">
                  Buy now
                </Button>
              </form>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
