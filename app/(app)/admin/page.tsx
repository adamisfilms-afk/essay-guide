import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { createChapter, deleteChapter, reorderChapter } from "@/app/(app)/admin/actions";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function AdminPage() {
  const db = createAdminClient();
  const { data: chapters } = await db
    .from("chapters")
    .select("id, title, position")
    .order("position", { ascending: true });

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-16 sm:px-6">
      <h1 className="text-3xl text-ink-900">Course chapters</h1>

      <Card className="flex flex-col gap-3 p-6 shadow-sm">
        <form action={createChapter} className="flex items-end gap-2">
          <div className="flex flex-1 flex-col gap-1.5">
            <Label htmlFor="title">New chapter title</Label>
            <Input id="title" name="title" placeholder="e.g. Chapter 1: Essay Fundamentals" required />
          </div>
          <Button type="submit">Add chapter</Button>
        </form>
      </Card>

      {(chapters ?? []).length === 0 ? (
        <p className="text-sm text-ink-600">
          No chapters yet &mdash; add your first chapter above to start building the course.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {(chapters ?? []).map((chapter, index) => (
            <Card key={chapter.id} className="flex items-center justify-between gap-4 p-4 shadow-sm">
              <Link href={`/admin/chapters/${chapter.id}`} className="flex-1 text-ink-900 hover:text-brand-700">
                {chapter.title}
              </Link>
              <div className="flex items-center gap-1">
                <form action={reorderChapter.bind(null, chapter.id, "up")}>
                  <Button variant="ghost" size="sm" type="submit" disabled={index === 0}>
                    Up
                  </Button>
                </form>
                <form action={reorderChapter.bind(null, chapter.id, "down")}>
                  <Button variant="ghost" size="sm" type="submit" disabled={index === (chapters?.length ?? 0) - 1}>
                    Down
                  </Button>
                </form>
                <form action={deleteChapter.bind(null, chapter.id)}>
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
