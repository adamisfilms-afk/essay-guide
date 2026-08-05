import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "The GAMSAT Section 2 Starter Pack — The Essay Guide",
  description:
    "A free starter pack for GAMSAT Section 2: practice prompts and a 4-week run-in plan.",
  robots: { index: false, follow: false },
};

const TASK_A_SETS = [
  {
    name: "Set 1",
    quotes: [
      "Science is a way of thinking much more than it is a body of knowledge.",
      "The only true wisdom is in knowing you know nothing.",
      "Imagination is more important than knowledge.",
      "An investment in knowledge pays the best interest.",
    ],
  },
  {
    name: "Set 2",
    quotes: [
      "We shape our tools, and thereafter our tools shape us.",
      "Any sufficiently advanced technology is indistinguishable from magic.",
      "Progress is impossible without change.",
      "The saddest aspect of life is that science gathers knowledge faster than society gathers wisdom.",
    ],
  },
  {
    name: "Set 3",
    quotes: [
      "Power tends to corrupt, and absolute power corrupts absolutely.",
      "The measure of a man is what he does with power.",
      "In a democracy, the people get the government they deserve.",
      "Nearly all men can stand adversity, but if you want to test a man's character, give him power.",
    ],
  },
];

const TASK_B_SETS = [
  {
    name: "Set 4",
    quotes: [
      "Happiness is not something ready made. It comes from your own actions.",
      "The unexamined life is not worth living.",
      "It is not how much we have, but how much we enjoy, that makes happiness.",
      "Happiness depends upon ourselves.",
    ],
  },
  {
    name: "Set 5",
    quotes: [
      "Ever tried. Ever failed. No matter. Try again. Fail again. Fail better.",
      "There is no such thing as failure, only feedback.",
      "Fall seven times, stand up eight.",
      "Our greatest glory is not in never falling, but in rising every time we fall.",
    ],
  },
  {
    name: "Set 6",
    quotes: [
      "No man is an island.",
      "The privilege of a lifetime is to become who you truly are.",
      "We are all more simply human than otherwise.",
      "A person is a person through other people.",
    ],
  },
];

const WEEKS = [
  {
    title: "4 weeks out: lock your structure.",
    body: "Get a repeatable structure for the intro, body and conclusion, and understand the difference between Task A (argumentative) and Task B (reflective). Whether that's my system or your own, decide how you'll write before you're under pressure. Practise identifying the theme and writing a clear contention from a few of the prompt sets above.",
  },
  {
    title: "3 weeks out: build your example bank.",
    body: "Strong essays lean on strong examples. Pull together 8-10 real historical, cultural and political examples you can weave into arguments (a few flexible ones beat many niche ones). Write two or three introductions only from the prompts. Get fast at theme, contention, and a clean opening.",
  },
  {
    title: "2 weeks out: practise full essays to time.",
    body: "Now write complete essays, 30 minutes each, two or three times a week. Get feedback on at least one, so you're fixing the right things instead of guessing.",
  },
  {
    title: "1 week out: sharpen and simulate.",
    body: "Lighter load. Do one or two timed run-throughs under real conditions (both tasks under 65 minutes). Review your feedback, tidy your example bank, and then rest.",
  },
];

function EnrolCta({ label }: { label: string }) {
  return (
    <Button
      size="lg"
      nativeButton={false}
      render={
        <Link href="/#pricing" data-ga-cta="starter-pack-enrol">
          {label} <ArrowRightIcon className="size-4" aria-hidden="true" />
        </Link>
      }
    />
  );
}

export default function StarterPackPage() {
  return (
    <>
      <section className="bg-brand-50">
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-4 px-4 py-16 text-center sm:px-6 sm:py-24">
          <h1 className="text-4xl text-ink-900 sm:text-5xl">
            The GAMSAT Section 2 Starter Pack
          </h1>
          <p className="mt-2 text-lg text-ink-600">Hey, it&apos;s Adam here 👋</p>
          <p className="max-w-xl text-ink-600">
            The September sitting is close, and Section 2 is the section where a
            little focused work goes a long way.
          </p>
          <p className="max-w-xl text-ink-600">
            This is a small pack to get you moving: a set of practice prompts to
            write from, and a simple week-by-week plan for the run-in. Use them
            alongside whatever structure you&apos;re already working with.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
        <Card className="flex flex-col items-center gap-4 border-orange bg-orange-50 p-6 text-center ring-2 ring-orange">
          <p className="text-ink-900">
            Want access to the complete Section 2 Prep Course + 2 Live Workshops?
          </p>
          <EnrolCta label="Enrol in the GAMSAT Essay Guide Now!" />
        </Card>
      </section>

      <section className="mx-auto max-w-[720px] px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">
          Part 1: Practice prompts
        </h2>
        <p className="mt-4 text-ink-600">
          The best way to get real practice when you&apos;re starting preparation
          for Section 2 is to start by writing essays, putting pen to paper,
          iterating and improving, and becoming a more confident writer.
        </p>
        <p className="mt-4 text-ink-600">
          To get you started I&apos;ve included several quote sets. Your job here
          is the same as on the day of the exam:
        </p>
        <ol className="mt-4 flex list-decimal flex-col gap-1.5 pl-5 text-ink-700">
          <li>Read the quotes</li>
          <li>Find the underlying theme, and write to the theme - not to a single quote</li>
          <li>
            Set a timer (30 minutes per essay is goal but feel free to start at
            50-60 minutes) and get going
          </li>
        </ol>

        <h3 className="mt-10 text-xl text-ink-900">
          Task A - socio-cultural / argumentative
        </h3>
        <div className="mt-4 flex flex-col gap-4">
          {TASK_A_SETS.map((set) => (
            <Card key={set.name} className="flex flex-col gap-2 p-5 shadow-sm">
              <p className="text-sm font-semibold text-brand-700">{set.name}</p>
              <ul className="flex flex-col gap-2">
                {set.quotes.map((quote) => (
                  <li key={quote} className="text-ink-700 italic">
                    &ldquo;{quote}&rdquo;
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <h3 className="mt-10 text-xl text-ink-900">Task B - personal / reflective</h3>
        <div className="mt-4 flex flex-col gap-4">
          {TASK_B_SETS.map((set) => (
            <Card key={set.name} className="flex flex-col gap-2 p-5 shadow-sm">
              <p className="text-sm font-semibold text-brand-700">{set.name}</p>
              <ul className="flex flex-col gap-2">
                {set.quotes.map((quote) => (
                  <li key={quote} className="text-ink-700 italic">
                    &ldquo;{quote}&rdquo;
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-surface-2">
        <div className="mx-auto max-w-[720px] px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">
            Part 2: Your final 4 weeks before Section 2
          </h2>
          <p className="mt-4 text-ink-600">
            A simple plan. The point isn&apos;t always to write more essays but
            rather to spend the time on the right things.
          </p>
          <div className="mt-8 flex flex-col gap-6">
            {WEEKS.map((week) => (
              <div key={week.title} className="flex flex-col gap-1.5">
                <h3 className="text-lg font-semibold text-ink-900">{week.title}</h3>
                <p className="text-ink-600">{week.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[720px] flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 sm:py-24">
        <div className="flex flex-col gap-1 text-ink-700">
          <p>I hope you found this mini-guide helpful!</p>
          <p>
            Good luck with your prep,
            <br />
            Adam ✌️
          </p>
        </div>

        <Card className="flex flex-col items-center gap-4 border-orange bg-orange-50 p-6 text-center ring-2 ring-orange">
          <p className="text-sm text-ink-700">
            P.S. Want the full guide? I&apos;ve dropped the GAMSAT Essay Guide to
            $79 for the September cohort until 9 August 2026 (it&apos;s normally
            $99) - everything in one place + 2 live essay writing workshops! 👇
          </p>
          <EnrolCta label="Enrol Now" />
        </Card>
      </section>

      <section className="bg-surface-2">
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-4 px-4 py-16 text-center sm:px-6 sm:py-24">
          <div className="relative size-20 overflow-hidden rounded-full shadow-sm">
            <Image
              src="/headshot.png"
              alt="Adam, founder of The Essay Guide"
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <p className="max-w-lg text-ink-600">
            Hi, I&apos;m Adam 👋 I&apos;m a doctor, GAMSAT mentor, and the founder
            of The GAMSAT Guide. Over the past several years I&apos;ve helped
            hundreds of students through the GAMSAT - with a particular focus on
            the section most people ignore: Section 2. This is a free guide but
            consider checking out our full course, personalised feedback and
            mock exams!
          </p>
          <div className="flex items-center gap-4 text-sm">
            <a
              href="http://instagram.com/thegamsatguide"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-700 underline"
            >
              Instagram
            </a>
            <a
              href="https://www.youtube.com/@adam_is"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-700 underline"
            >
              YouTube
            </a>
            <Link href="/" className="text-brand-700 underline">
              Submit your essay for personalised feedback!
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
