import Link from "next/link";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { createPage, deletePage, reorderPage } from "@/app/(app)/admin/actions";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function AdminChapterPage({
  params,
}: {
  params: Promise<{ chapterId: string }>;
}) {
  const { chapterId } = await params;
  const db = createAdminClient();

  const { data: chapter } = await db
    .from("chapters")
    .select("id, title")
    .eq("id", chapterId)
    .maybeSingle();

  if (!chapter) notFound();

  const { data: pages } = await db
    .from("pages")
    .select("id, title, position")
    .eq("chapter_id", chapterId)
    .order("position", { ascending: true });

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-1">
        <Link href="/admin" className="text-sm text-ink-600 hover:text-brand-700">
          &larr; All chapters
        </Link>
        <h1 className="text-3xl text-ink-900">{chapter.title}</h1>
      </div>

      <Card className="flex flex-col gap-3 p-6 shadow-sm">
        <form action={createPage.bind(null, chapterId)} className="flex items-end gap-2">
          <div className="flex flex-1 flex-col gap-1.5">
            <Label htmlFor="title">New lesson title</Label>
            <Input id="title" name="title" placeholder="e.g. Lesson 1: What Markers Look For" required />
          </div>
          <Button type="submit">Add lesson</Button>
        </form>
      </Card>

      {(pages ?? []).length === 0 ? (
        <p className="text-sm text-ink-600">No lessons yet &mdash; add the first one above.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {(pages ?? []).map((page, index) => (
            <Card key={page.id} className="flex items-center justify-between gap-4 p-4 shadow-sm">
              <Link
                href={`/admin/chapters/${chapterId}/pages/${page.id}`}
                className="flex-1 text-ink-900 hover:text-brand-700"
              >
                {page.title}
              </Link>
              <div className="flex items-center gap-1">
                <form action={reorderPage.bind(null, chapterId, page.id, "up")}>
                  <Button variant="ghost" size="sm" type="submit" disabled={index === 0}>
                    Up
                  </Button>
                </form>
                <form action={reorderPage.bind(null, chapterId, page.id, "down")}>
                  <Button variant="ghost" size="sm" type="submit" disabled={index === (pages?.length ?? 0) - 1}>
                    Down
                  </Button>
                </form>
                <form action={deletePage.bind(null, chapterId, page.id)}>
                  <Button variant="ghost" size="sm" type="submit">
                    Delete
                  </Button>
                </form>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
