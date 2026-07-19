import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

export type CourseOutline = {
  chapters: {
    id: string;
    title: string;
    position: number;
    completed: boolean;
    pages: { id: string; title: string; position: number; completed: boolean }[];
  }[];
};

export async function getCourseOutline(userId: string): Promise<CourseOutline> {
  const db = createAdminClient();

  const [{ data: chapters }, { data: pages }, { data: progress }] = await Promise.all([
    db.from("chapters").select("id, title, position").order("position", { ascending: true }),
    db.from("pages").select("id, chapter_id, title, position").order("position", { ascending: true }),
    db.from("progress").select("page_id").eq("user_id", userId).not("completed_at", "is", null),
  ]);

  const completedPageIds = new Set((progress ?? []).map((p) => p.page_id));

  return {
    chapters: (chapters ?? []).map((chapter) => {
      const chapterPages = (pages ?? [])
        .filter((page) => page.chapter_id === chapter.id)
        .map((page) => ({
          id: page.id,
          title: page.title,
          position: page.position,
          completed: completedPageIds.has(page.id),
        }));

      return {
        id: chapter.id,
        title: chapter.title,
        position: chapter.position,
        completed: chapterPages.length > 0 && chapterPages.every((p) => p.completed),
        pages: chapterPages,
      };
    }),
  };
}

export async function getOverallProgress(userId: string) {
  const outline = await getCourseOutline(userId);
  const allPages = outline.chapters.flatMap((c) => c.pages);
  const total = allPages.length;
  const completed = allPages.filter((p) => p.completed).length;
  return { total, completed, percent: total === 0 ? 0 : Math.round((completed / total) * 100) };
}

export async function getNextIncompletePage(userId: string) {
  const outline = await getCourseOutline(userId);
  for (const chapter of outline.chapters) {
    for (const page of chapter.pages) {
      if (!page.completed) return { chapterId: chapter.id, pageId: page.id };
    }
  }
  // Everything complete (or no content yet) — fall back to the very first page.
  const first = outline.chapters[0]?.pages[0];
  const firstChapter = outline.chapters[0];
  if (first && firstChapter) return { chapterId: firstChapter.id, pageId: first.id };
  return null;
}

export async function markPageComplete(userId: string, pageId: string, completed: boolean) {
  const db = createAdminClient();
  await db
    .from("progress")
    .upsert(
      { user_id: userId, page_id: pageId, completed_at: completed ? new Date().toISOString() : null },
      { onConflict: "user_id,page_id" }
    );
}
