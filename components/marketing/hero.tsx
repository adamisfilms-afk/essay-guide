import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="bg-brand-50">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col items-start gap-6">
          <h1 className="max-w-2xl text-4xl text-ink-900 sm:text-5xl">
            Master the Essay and Score 70+ in Section II.
          </h1>
          <p className="max-w-xl text-lg text-ink-600">
            A structured GAMSAT Section II course built around a repeatable
            essay system &mdash; plus essay feedback, mock exams, and a
            community of students working toward the same score.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={
                <Link href="/checkout">
                  Enrol Now <span aria-hidden="true">&rarr;</span>
                </Link>
              }
            />
            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<Link href="#watch-intro">See what&apos;s inside</Link>}
            />
            <span className="text-sm text-ink-600">From $99</span>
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
