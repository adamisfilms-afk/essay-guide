import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { Card } from "@/components/ui/card";

export default async function CommunityPage() {
  const db = createAdminClient();
  const [{ data: categories }, { data: threads }] = await Promise.all([
    db.from("forum_categories").select("id, name").order("position", { ascending: true }),
    db.from("threads").select("category_id"),
  ]);

  const threadCounts = new Map<string, number>();
  for (const thread of threads ?? []) {
    threadCounts.set(thread.category_id, (threadCounts.get(thread.category_id) ?? 0) + 1);
  }

  return (
    <section className="mx-auto flex max-w-[720px] flex-col gap-6 px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl text-ink-900">Community</h1>
        <p className="text-ink-600">
          Ask questions, share progress, and connect with other students.
        </p>
      </div>

      {(categories ?? []).length === 0 ? (
        <p className="text-sm text-ink-600">No categories yet — check back soon.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {(categories ?? []).map((category) => (
            <Card key={category.id} className="p-4 shadow-sm">
              <Link
                href={`/community/${category.id}`}
                className="flex items-center justify-between text-ink-900 hover:text-brand-700"
              >
                <span className="font-medium">{category.name}</span>
                <span className="text-sm text-ink-400">
                  {threadCounts.get(category.id) ?? 0} threads
                </span>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
