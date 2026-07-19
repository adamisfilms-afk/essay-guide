import { Card } from "@/components/ui/card";
import { StarRating } from "@/components/marketing/star-rating";

const SAMPLE_TESTIMONIALS = [
  {
    initials: "JS",
    name: "J. S.",
    result: "Scored 72 in Section II",
    quote:
      "The essay structure finally clicked for me once I had a system to follow instead of winging it every time.",
  },
  {
    initials: "MK",
    name: "M. K.",
    result: "Scored 68 in Section II",
    quote:
      "The feedback on my practice essays pointed out exactly what was holding my score back.",
  },
  {
    initials: "RT",
    name: "R. T.",
    result: "Scored 75 in Section II",
    quote:
      "Having a community to compare notes with made prep a lot less isolating.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-surface-2">
      <div className="mx-auto max-w-[1120px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">What students say</h2>
          <p className="mt-3 text-sm text-ink-600">
            Sample testimonials shown while we collect real cohort reviews - not actual student feedback.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((t) => (
            <Card key={t.name} className="flex flex-col gap-3 p-6 shadow-sm">
              <StarRating />
              <p className="text-sm text-ink-700">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-auto flex items-center gap-3 border-t border-line pt-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
                  {t.initials}
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-ink-900">{t.name}</span>
                  <span className="text-xs text-ink-600">{t.result}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
