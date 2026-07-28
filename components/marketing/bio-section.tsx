import Image from "next/image";

export function BioSection() {
  return (
    <section data-ga-section="bio" className="mx-auto max-w-2xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24">
      <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">Who&apos;s teaching this?</h2>

      <div className="mt-6 flex items-center gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-full shadow-sm">
          <Image
            src="/headshot.png"
            alt="Adam, founder of The Essay Guide"
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-medium text-ink-900">Adam</p>
          <p className="text-sm text-ink-600">Founder, The Essay Guide</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 text-ink-700">
        <p>
          Hi, I&apos;m Adam 👋. I&apos;m a doctor, a GAMSAT mentor, and the
          founder of The GAMSAT Guide. Over the past few years I&apos;ve
          helped countless students through the GAMSAT - with a
          particular focus on the section most people ignore: Section 2.
        </p>
        <p>
          Here&apos;s the honest version of my story. When I sat the
          GAMSAT, the essays were the part I was most nervous about. They
          ended up being my strongest section - not because I&apos;m
          a naturally gifted writer, but because I stopped improvising and
          built a clear, repeatable system. And it&apos;s what got me into
          medicine.
        </p>
        <p>
          Since then I&apos;ve grown The GAMSAT Guide to over 8,000
          downloads and more than 100,000 views on YouTube, teaching the
          exact frameworks I used myself.
        </p>
        <p className="font-medium text-ink-900">
          Because a little improvement in Section 2 goes a long way. Let
          me show you exactly how.
        </p>
      </div>
    </section>
  );
}
