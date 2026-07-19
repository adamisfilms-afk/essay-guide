import Image from "next/image";

export function BioSection() {
  return (
    <section className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl text-ink-900 sm:text-4xl">Who&apos;s teaching this?</h2>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr] lg:items-start">
        <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-xl shadow-sm lg:w-full">
          <Image
            src="/headshot.png"
            alt="Adam, founder of The Essay Guide"
            fill
            sizes="(min-width: 1024px) 240px, 192px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-4 text-ink-700">
          <p>
            Hi, I&apos;m Adam 👋. I&apos;m a doctor, a GAMSAT mentor, and the
            founder of The GAMSAT Guide. Over the past few years I&apos;ve
            helped countless students through the GAMSAT &mdash; with a
            particular focus on the section most people ignore: Section 2.
          </p>
          <p>
            Here&apos;s the honest version of my story. When I sat the
            GAMSAT, the essays were the part I was most nervous about. They
            ended up being my strongest section &mdash; not because I&apos;m
            a naturally gifted writer, but because I stopped improvising and
            built a clear, repeatable system. And it&apos;s what got me into
            medicine.
          </p>
          <p>
            Since then I&apos;ve grown The GAMSAT Guide to over 8,000
            downloads and more than 100,000 views on YouTube, teaching the
            exact frameworks I used myself. Before medicine I studied
            Biomedical Science, so I&apos;ve been on every side of this exam
            &mdash; sitting it, teaching it, and living the career it leads
            to.
          </p>
          <p>
            I won&apos;t give you vague advice like &ldquo;just write more
            essays&rdquo;. I&apos;ll teach you the actual structure, how to
            nail your contention, and the habits that genuinely move your
            score &mdash; through the course and hands-on live workshops.
          </p>
          <p className="font-medium text-ink-900">
            Because a little improvement in Section 2 goes a long way. Let
            me show you exactly how.
          </p>
        </div>
      </div>
    </section>
  );
}
