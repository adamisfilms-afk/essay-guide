"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendAnnouncementEmails, notifyThreadAuthorOfReply } from "@/lib/notifications/email";

async function requireSession() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
  return session;
}

async function getBaseUrl() {
  const h = await headers();
  const protocol = h.get("x-forwarded-proto") ?? "http";
  return `${protocol}://${h.get("host")}`;
}

export type CreateThreadResult = { error: string | null };

export async function createThread(
  categoryId: string,
  _prev: CreateThreadResult | null,
  formData: FormData
): Promise<CreateThreadResult> {
  const session = await requireSession();
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const isAnnouncement = session.role === "admin" && formData.get("announcement") === "on";

  if (!title || !body) {
    return { error: "Title and body are required." };
  }

  const db = createAdminClient();
  const { data: thread, error } = await db
    .from("threads")
    .insert({
      category_id: categoryId,
      author_id: session.sub,
      title,
      body,
      is_announcement: isAnnouncement,
    })
    .select("id")
    .single();

  if (error || !thread) {
    return { error: "Something went wrong creating your thread." };
  }

  if (isAnnouncement) {
    const baseUrl = await getBaseUrl();
    const threadUrl = `${baseUrl}/community/${categoryId}/${thread.id}`;
    await sendAnnouncementEmails(baseUrl, title, threadUrl);
  }

  revalidatePath(`/community/${categoryId}`);
  redirect(`/community/${categoryId}/${thread.id}`);
}

export async function createPost(categoryId: string, threadId: string, formData: FormData) {
  const session = await requireSession();
  const body = String(formData.get("body") ?? "").trim();
  if (!body) return;

  const db = createAdminClient();
  await db.from("posts").insert({ thread_id: threadId, author_id: session.sub, body });

  const { data: thread } = await db
    .from("threads")
    .select("title, author_id, users(email)")
    .eq("id", threadId)
    .maybeSingle();

  if (thread && thread.author_id !== session.sub && thread.users?.email) {
    const baseUrl = await getBaseUrl();
    const threadUrl = `${baseUrl}/community/${categoryId}/${threadId}`;
    await notifyThreadAuthorOfReply(baseUrl, thread.author_id, thread.users.email, thread.title, threadUrl);
  }

  revalidatePath(`/community/${categoryId}/${threadId}`);
}

async function canModerate(authorId: string) {
  const session = await getSession();
  if (!session) return false;
  return session.role === "admin" || session.sub === authorId;
}

export async function deleteThread(categoryId: string, threadId: string, authorId: string) {
  if (!(await canModerate(authorId))) throw new Error("Forbidden");
  const db = createAdminClient();
  await db.from("threads").delete().eq("id", threadId);
  revalidatePath(`/community/${categoryId}`);
  redirect(`/community/${categoryId}`);
}

export async function deletePost(categoryId: string, threadId: string, postId: string, authorId: string) {
  if (!(await canModerate(authorId))) throw new Error("Forbidden");
  const db = createAdminClient();
  await db.from("posts").delete().eq("id", postId);
  revalidatePath(`/community/${categoryId}/${threadId}`);
}

export async function togglePin(categoryId: string, threadId: string, pinned: boolean) {
  const session = await getSession();
  if (!session || session.role !== "admin") throw new Error("Forbidden");
  const db = createAdminClient();
  await db.from("threads").update({ pinned: !pinned }).eq("id", threadId);
  revalidatePath(`/community/${categoryId}`);
}
