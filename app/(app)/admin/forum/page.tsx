import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  createForumCategory,
  deleteForumCategory,
  reorderForumCategory,
} from "@/app/(app)/admin/actions";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function AdminForumPage() {
  const db = createAdminClient();
  const { data: categories } = await db
    .from("forum_categories")
    .select("id, name, slug, position")
    .order("position", { ascending: true });

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-1">
        <Link href="/admin" className="text-sm text-ink-600 hover:text-brand-700">
          &larr; Admin
        </Link>
        <h1 className="text-3xl text-ink-900">Forum categories</h1>
      </div>

      <Card className="flex flex-col gap-3 p-6 shadow-sm">
        <form action={createForumCategory} className="flex items-end gap-2">
          <div className="flex flex-1 flex-col gap-1.5">
            <Label htmlFor="name">New category name</Label>
            <Input id="name" name="name" placeholder="e.g. General" required />
          </div>
          <Button type="submit">Add category</Button>
        </form>
      </Card>

      {(categories ?? []).length === 0 ? (
        <p className="text-sm text-ink-600">
          No categories yet &mdash; add one above so students can start posting.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {(categories ?? []).map((category, index) => (
            <Card key={category.id} className="flex items-center justify-between gap-4 p-4 shadow-sm">
              <span className="flex-1 text-ink-900">{category.name}</span>
              <div className="flex items-center gap-1">
                <form action={reorderForumCategory.bind(null, category.id, "up")}>
                  <Button variant="ghost" size="sm" type="submit" disabled={index === 0}>
                    Up
                  </Button>
                </form>
                <form action={reorderForumCategory.bind(null, category.id, "down")}>
                  <Button
                    variant="ghost"
                    size="sm"
                    type="submit"
                    disabled={index === (categories?.length ?? 0) - 1}
                  >
                    Down
                  </Button>
                </form>
                <form action={deleteForumCategory.bind(null, category.id)}>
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
