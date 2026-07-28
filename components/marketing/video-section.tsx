import { VideoEmbed } from "@/components/video-embed";

export function VideoSection() {
  return (
    <section id="watch-intro" data-ga-section="watch-intro" className="mx-auto max-w-[720px] px-4 pt-10 pb-16 sm:px-6">
      <div className="flex flex-col gap-4 text-center">
        <h2 className="text-xl font-bold text-ink-900 sm:text-2xl">See what&apos;s inside</h2>
        <p className="text-ink-600">
          A quick walkthrough of the course, straight from the founder.
        </p>
      </div>
      <VideoEmbed
        youtubeId="hamWYJuG6J0"
        title="The Essay Guide - course introduction"
        className="mt-8"
      />
    </section>
  );
}
