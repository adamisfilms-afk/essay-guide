import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckIcon } from "lucide-react";
import {
  formatAud,
  formatDeadline,
  LIVE_WORKSHOP,
  type AddonSlug,
  type CurrentPrice,
  type TierSlug,
} from "@/lib/pricing/schedule";

type Tier = {
  slug: TierSlug;
  name: string;
  features: string[];
  popular?: boolean;
};

const TIERS: Tier[] = [
  {
    slug: "course",
    name: "Course",
    features: ["Full course - 4 chapters, 18 lessons", "Past workshop recordings"],
  },
  {
    slug: "course-feedback",
    name: "Course + Feedback",
    popular: true,
    features: [
      "Full course - 4 chapters, 18 lessons",
      "Past workshop recordings",
      "1 essay feedback credit",
    ],
  },
  {
    slug: "complete",
    name: "Complete",
    features: [
      "Full course - 4 chapters, 18 lessons",
      "Past workshop recordings",
      "3 essay feedback credits",
      `Live workshop - ${LIVE_WORKSHOP.label}`,
    ],
  },
];

const ADDONS: { slug: AddonSlug; name: string; detail: string }[] = [
  { slug: "feedback-single", name: "Essay Feedback - Single", detail: "1 essay with feedback" },
  { slug: "feedback-3pack", name: "Essay Feedback - 3-Pack", detail: "3 essays with feedback" },
  { slug: "feedback-5pack", name: "Essay Feedback - 5-Pack", detail: "5 essays with feedback" },
  { slug: "mock-exam", name: "Simulated Mock Exam", detail: "Includes 2 essays with feedback" },
];

export function PricingSection({
  prices,
  buyQuery,
}: {
  prices: Record<TierSlug | AddonSlug, CurrentPrice>;
  /** Query string (with leading "?", or "") carried onto checkout links. */
  buyQuery: string;
}) {
  const saleEndsAt = prices.course.onSale ? prices.course.endsAt : null;

  return (
    <section
      id="pricing"
      data-ga-section="pricing"
      className="mx-auto max-w-[1120px] scroll-mt-20 px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">Enrol Now</h2>
        {saleEndsAt ? (
          <p className="mt-3 inline-block rounded-full bg-orange-50 px-4 py-1.5 text-sm font-medium text-ink-900 ring-1 ring-orange">
            Sale ends {formatDeadline(saleEndsAt)}
          </p>
        ) : (
          <p className="mt-3 text-ink-600">Choose the option that suits your preparation.</p>
        )}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {TIERS.map((tier) => {
          const price = prices[tier.slug];
          return (
            <Card
              key={tier.slug}
              className={`flex flex-col gap-4 p-6 shadow-sm ${
                tier.popular ? "border-orange bg-orange-50 ring-2 ring-orange" : ""
              }`}
            >
              <div className="flex min-h-6 items-center">
                {tier.popular && (
                  <span className="w-fit rounded-full bg-orange px-2.5 py-0.5 text-xs font-medium text-ink-900">
                    Most popular
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl text-ink-900">{tier.name}</h3>
                <p className="flex items-baseline gap-2">
                  {price.onSale && (
                    <s className="text-lg text-ink-400" aria-label={`Was ${formatAud(price.fullAmount)}`}>
                      {formatAud(price.fullAmount)}
                    </s>
                  )}
                  <span className="text-3xl text-brand-700">{formatAud(price.amount)}</span>
                </p>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-ink-600">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand-700" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                size="xl"
                className="mt-auto w-full"
                nativeButton={false}
                render={
                  <a
                    href={`/buy/${tier.slug}${buyQuery}`}
                    data-ga-cta={tier.slug}
                    data-ga-event="begin_checkout"
                    data-ga-value={price.amount / 100}
                  >
                    Buy now
                  </a>
                }
              />
            </Card>
          );
        })}
      </div>

      <div className="mt-16">
        <h3 className="text-center text-xl font-bold text-ink-900">Add-ons</h3>
        <p className="mt-2 text-center text-sm text-ink-600">
          Extra feedback and mock exams. Add-ons don&apos;t include course access.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADDONS.map((addon) => {
            const price = prices[addon.slug];
            return (
              <Card key={addon.slug} className="flex flex-col gap-3 p-5 shadow-sm">
                <div className="flex flex-col gap-1">
                  <h4 className="text-base text-ink-900">{addon.name}</h4>
                  <p className="text-2xl text-brand-700">{formatAud(price.amount)}</p>
                  <p className="text-sm text-ink-600">{addon.detail}</p>
                </div>
                <Button
                  variant="outline"
                  className="mt-auto w-full"
                  nativeButton={false}
                  render={
                    <a
                      href={`/buy/${addon.slug}${buyQuery}`}
                      data-ga-cta={addon.slug}
                      data-ga-event="begin_checkout"
                      data-ga-value={price.amount / 100}
                    >
                      Buy
                    </a>
                  }
                />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
