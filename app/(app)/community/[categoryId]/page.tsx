import Link from "next/link";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AvatarInitials } from "@/components/forum/avatar-initials";
import { RoleBadge } from "@/components/forum/role-badge";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;
  const db = createAdminClient();

  const { data: category } = await db
    .from("forum_categories")
    .select("id, name")
    .eq("id", categoryId)
    .maybeSingle();

  if (!category) notFound();

  const { data: threads } = await db
    .from("threads")
    .select("id, title, pinned, is_announcement, created_at, users(display_name, email, role)")
    .eq("category_id", categoryId)
    .order("pinned", { ascending: false })
    .order("created_at", { ascending: false });

  return (
    <section className="mx-auto flex max-w-[720px] flex-col gap-6 px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-1">
        <Link href="/community" className="text-sm text-ink-600 hover:text-brand-700">
          &larr; Community
        </Link>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl text-ink-900">{category.name}</h1>
          <Button
            size="sm"
            nativeButton={false}
            render={<Link href={`/community/${categoryId}/new`}>New thread</Link>}
          />
        </div>
      </div>

      {(threads ?? []).length === 0 ? (
        <p className="text-sm text-ink-600">No threads yet — be the first to post.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {(threads ?? []).map((thread) => (
            <Card key={thread.id} className="p-4 shadow-sm">
              <Link
                href={`/community/${categoryId}/${thread.id}`}
                className="flex items-center gap-3"
              >
                <AvatarInitials name={thread.users?.display_name ?? null} email={thread.users?.email ?? ""} />
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-center gap-2">
                    {thread.pinned && <span className="text-xs text-brand-700">📌</span>}
                    <span className="font-medium text-ink-900">{thread.title}</span>
                    {thread.users?.role && <RoleBadge role={thread.users.role} />}
                  </div>
                  <p className="text-sm text-ink-400">
                    {thread.users?.display_name ?? thread.users?.email}
                  </p>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
