import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/marketing/star-rating";
import { createCheckoutSession } from "@/app/checkout/actions";

export function Hero() {
  return (
    <section data-ga-section="hero" className="bg-brand-50">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col items-start gap-6">
          <h1 className="max-w-2xl text-4xl text-ink-900 sm:text-5xl">
            Master Section II and{" "}
            <span className="relative inline-block">
              Score 70+
              <svg
                className="absolute -bottom-1 left-0 h-3 w-full sm:-bottom-2 sm:h-4"
                viewBox="0 0 200 16"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8 Q 12 1, 22 8 T 42 8 T 62 8 T 82 8 T 102 8 T 122 8 T 142 8 T 162 8 T 182 8 T 198 8"
                  stroke="var(--color-orange)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            in the GAMSAT.
          </h1>
          <p className="max-w-xl text-lg text-ink-600">
            A structured GAMSAT Section II course built around a repeatable
            essay system - plus essay feedback and mock exams to get you
            ready for the real thing.
          </p>
          <div className="flex items-center gap-2">
            <StarRating />
            <span className="text-sm font-medium text-ink-700">
              Over 100 5-star reviews
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <form action={createCheckoutSession}>
              <input type="hidden" name="slug" value="course" />
              <Button
                type="submit"
                size="xl"
                data-ga-cta="hero-enrol"
                data-ga-event="begin_checkout"
              >
                Enrol Now <ArrowRightIcon className="size-5" aria-hidden="true" />
              </Button>
            </form>
            <Button
              variant="outline"
              size="xl"
              nativeButton={false}
              render={
                <Link href="#watch-intro" data-ga-cta="hero-see-whats-inside">
                  See what&apos;s inside
                </Link>
              }
            />
          </div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-sm text-ink-600">From</span>
            <span className="text-lg font-semibold text-brand-700">$79</span>
            <span className="text-sm text-ink-400 line-through">$99</span>
            <span className="text-xs text-ink-400">On sale until 9 August 2026</span>
          </div>
        </div>

        <div className="relative mx-auto aspect-4/3 w-full max-w-md overflow-hidden rounded-xl shadow-brand sm:aspect-square">
          <Image
            src="/course-book-hero.png"
            alt="The Essay Guide course book"
            fill
            priority
            sizes="(min-width: 1024px) 448px, 100vw"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
