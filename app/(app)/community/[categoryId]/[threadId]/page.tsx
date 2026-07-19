import Link from "next/link";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";
import { deleteThread, deletePost, togglePin } from "@/app/(app)/community/actions";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AvatarInitials } from "@/components/forum/avatar-initials";
import { RoleBadge } from "@/components/forum/role-badge";
import { ReplyForm } from "@/app/(app)/community/[categoryId]/[threadId]/reply-form";

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ categoryId: string; threadId: string }>;
}) {
  const { categoryId, threadId } = await params;
  const db = createAdminClient();
  const session = await getSession();

  const { data: thread } = await db
    .from("threads")
    .select("id, title, body, pinned, created_at, author_id, users(display_name, email, role)")
    .eq("id", threadId)
    .eq("category_id", categoryId)
    .maybeSingle();

  if (!thread) notFound();

  const { data: posts } = await db
    .from("posts")
    .select("id, body, created_at, author_id, users(display_name, email, role)")
    .eq("thread_id", threadId)
    .order("created_at", { ascending: true });

  const isAdmin = session?.role === "admin";
  const canModerateThread = isAdmin || session?.sub === thread.author_id;

  return (
    <section className="mx-auto flex max-w-[720px] flex-col gap-6 px-4 py-16 sm:px-6">
      <Link href={`/community/${categoryId}`} className="text-sm text-ink-600 hover:text-brand-700">
        &larr; Back
      </Link>

      <Card className="flex flex-col gap-3 p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <AvatarInitials name={thread.users?.display_name ?? null} email={thread.users?.email ?? ""} />
          <div className="flex flex-1 flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="font-medium text-ink-900">
                {thread.users?.display_name ?? thread.users?.email}
              </span>
              {thread.users?.role && <RoleBadge role={thread.users.role} />}
              {thread.pinned && <span className="text-xs text-brand-700">📌 Pinned</span>}
            </div>
            <h1 className="text-2xl text-ink-900">{thread.title}</h1>
          </div>
        </div>
        <p className="whitespace-pre-wrap text-ink-800">{thread.body}</p>

        {(isAdmin || canModerateThread) && (
          <div className="flex items-center gap-2 border-t border-line pt-3">
            {isAdmin && (
              <form action={togglePin.bind(null, categoryId, threadId, thread.pinned)}>
                <Button variant="ghost" size="sm" type="submit">
                  {thread.pinned ? "Unpin" : "Pin"}
                </Button>
              </form>
            )}
            {canModerateThread && (
              <form action={deleteThread.bind(null, categoryId, threadId, thread.author_id)}>
                <Button variant="ghost" size="sm" type="submit">
                  Delete thread
                </Button>
              </form>
            )}
          </div>
        )}
      </Card>

      <div className="flex flex-col gap-3">
        {(posts ?? []).map((post) => {
          const canModeratePost = isAdmin || session?.sub === post.author_id;
          return (
            <Card key={post.id} className="flex flex-col gap-2 p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <AvatarInitials name={post.users?.display_name ?? null} email={post.users?.email ?? ""} />
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-ink-900">
                      {post.users?.display_name ?? post.users?.email}
                    </span>
                    {post.users?.role && <RoleBadge role={post.users.role} />}
                  </div>
                  <p className="whitespace-pre-wrap text-sm text-ink-800">{post.body}</p>
                </div>
              </div>
              {canModeratePost && (
                <form
                  action={deletePost.bind(null, categoryId, threadId, post.id, post.author_id)}
                  className="self-end"
                >
                  <Button variant="ghost" size="sm" type="submit">
                    Delete
                  </Button>
                </form>
              )}
            </Card>
          );
        })}
      </div>

      {session && <ReplyForm categoryId={categoryId} threadId={threadId} />}
    </section>
  );
}
