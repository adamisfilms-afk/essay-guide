import { createCheckoutSession } from "@/app/checkout/actions";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckIcon } from "lucide-react";

function formatAud(cents: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(cents / 100);
}

function formatName(name: string) {
  return name.replace(/—/g, "-");
}

type Product = {
  slug: string;
  name: string;
  price_aud_cents: number;
  feedback_credits: number;
  grants_mock_exam: boolean;
};

export function PricingSection({ products }: { products: Product[] }) {
  const course = products.find((p) => p.slug === "course");
  const rest = products.filter((p) => p.slug !== "course");
  const ordered = course ? [course, ...rest] : products;

  return (
    <section id="pricing" data-ga-section="pricing" className="mx-auto max-w-[1120px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">Enrol Now</h2>
        <p className="mt-3 text-ink-600">
          Any purchase grants full access to the LMS.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                <span className="w-fit rounded-full bg-orange px-2.5 py-0.5 text-xs font-medium text-ink-900">
                  Most popular
                </span>
              )}
              <div className="flex flex-col gap-1">
                <h3 className="text-xl text-ink-900">{formatName(product.name)}</h3>
                {isCourse ? (
                  <>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <p className="text-3xl text-brand-700">{formatAud(product.price_aud_cents)}</p>
                      <p className="text-lg text-ink-400 line-through">{formatAud(9900)}</p>
                    </div>
                    <p className="text-xs text-ink-400">On sale until 1 August 2026</p>
                  </>
                ) : (
                  <p className="text-3xl text-brand-700">{formatAud(product.price_aud_cents)}</p>
                )}
              </div>
              <ul className="flex flex-col gap-2 text-sm text-ink-600">
                {isCourse && (
                  <li className="flex items-center gap-2">
                    <CheckIcon className="size-4 shrink-0 text-brand-700" />
                    Full LMS access - 4 chapters, 18 lessons, plus 2 live workshops
                  </li>
                )}
                {product.feedback_credits > 0 && (
                  <li className="flex items-center gap-2">
                    <CheckIcon className="size-4 shrink-0 text-brand-700" />
                    {product.feedback_credits} essay feedback credit
                    {product.feedback_credits > 1 ? "s" : ""}
                  </li>
                )}
                {product.grants_mock_exam && (
                  <li className="flex items-center gap-2">
                    <CheckIcon className="size-4 shrink-0 text-brand-700" />
                    Includes 2 essays with feedback
                  </li>
                )}
              </ul>
              <form action={createCheckoutSession} className="mt-auto">
                <input type="hidden" name="slug" value={product.slug} />
                <Button
                  type="submit"
                  size="xl"
                  className="w-full"
                  data-ga-cta={product.slug}
                  data-ga-event="begin_checkout"
                  data-ga-value={product.price_aud_cents / 100}
                >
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
