import Link from "next/link";
import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCourseOutline, markPageComplete } from "@/lib/lms/progress";
import { LessonContent } from "@/components/lesson-content";
import { VideoEmbed } from "@/components/video-embed";
import { Button } from "@/components/ui/button";

export default async function CoursePlayerPage({
  params,
}: {
  params: Promise<{ chapterId: string; pageId: string }>;
}) {
  const { chapterId, pageId } = await params;
  const session = await getSession();
  const db = createAdminClient();

  const { data: page } = await db
    .from("pages")
    .select("id, title, content, video_url")
    .eq("id", pageId)
    .eq("chapter_id", chapterId)
    .maybeSingle();

  if (!page) notFound();

  const outline = await getCourseOutline(session!.sub);
  const flatPages = outline.chapters.flatMap((c) => c.pages.map((p) => ({ ...p, chapterId: c.id })));
  const index = flatPages.findIndex((p) => p.id === pageId);
  const prev = index > 0 ? flatPages[index - 1] : null;
  const next = index >= 0 && index < flatPages.length - 1 ? flatPages[index + 1] : null;
  const completed = flatPages[index]?.completed ?? false;

  async function toggleComplete() {
    "use server";
    await markPageComplete(session!.sub, pageId, !completed);
    revalidatePath("/course", "layout");
    revalidatePath("/dashboard");
  }

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-12 sm:px-6">
      <h1 className="text-3xl text-ink-900">{page.title}</h1>

      {page.video_url && <VideoEmbed url={page.video_url} title={page.title} />}

      <LessonContent content={(page.content as object) ?? { type: "doc", content: [] }} />

      <form action={toggleComplete}>
        <Button variant={completed ? "outline" : "default"} type="submit">
          {completed ? "Mark as incomplete" : "Mark complete"}
        </Button>
      </form>

      <div className="flex items-center justify-between border-t border-line pt-4">
        {prev ? (
          <Link href={`/course/${prev.chapterId}/${prev.id}`} className="text-sm text-brand-700 hover:underline">
            &larr; {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/course/${next.chapterId}/${next.id}`} className="text-sm text-brand-700 hover:underline">
            {next.title} &rarr;
          </Link>
        ) : (
          <span />
        )}
      </div>
    </section>
  );
}
