"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { uploadLessonImage } from "@/lib/uploads/lesson-image";
import type { Json } from "@/lib/supabase/database.types";

async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    throw new Error("Forbidden");
  }
  return session;
}

export async function createChapter(formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return;

  const db = createAdminClient();
  const { data: existing } = await db
    .from("chapters")
    .select("position")
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();

  await db.from("chapters").insert({ title, position: (existing?.position ?? -1) + 1 });
  revalidatePath("/admin");
}

export async function renameChapter(chapterId: string, formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return;

  const db = createAdminClient();
  await db.from("chapters").update({ title }).eq("id", chapterId);
  revalidatePath("/admin");
}

export async function deleteChapter(chapterId: string) {
  await requireAdmin();
  const db = createAdminClient();
  await db.from("chapters").delete().eq("id", chapterId);
  revalidatePath("/admin");
}

export async function reorderChapter(chapterId: string, direction: "up" | "down") {
  await requireAdmin();
  const db = createAdminClient();
  const { data: chapters } = await db
    .from("chapters")
    .select("id, position")
    .order("position", { ascending: true });
  if (!chapters) return;

  const index = chapters.findIndex((c) => c.id === chapterId);
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || swapIndex < 0 || swapIndex >= chapters.length) return;

  const a = chapters[index];
  const b = chapters[swapIndex];
  await db.from("chapters").update({ position: b.position }).eq("id", a.id);
  await db.from("chapters").update({ position: a.position }).eq("id", b.id);
  revalidatePath("/admin");
}

export async function createPage(chapterId: string, formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return;

  const db = createAdminClient();
  const { data: existing } = await db
    .from("pages")
    .select("position")
    .eq("chapter_id", chapterId)
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();

  await db
    .from("pages")
    .insert({ chapter_id: chapterId, title, position: (existing?.position ?? -1) + 1 });
  revalidatePath(`/admin/chapters/${chapterId}`);
}

export async function deletePage(chapterId: string, pageId: string) {
  await requireAdmin();
  const db = createAdminClient();
  await db.from("pages").delete().eq("id", pageId);
  revalidatePath(`/admin/chapters/${chapterId}`);
}

export async function reorderPage(chapterId: string, pageId: string, direction: "up" | "down") {
  await requireAdmin();
  const db = createAdminClient();
  const { data: pages } = await db
    .from("pages")
    .select("id, position")
    .eq("chapter_id", chapterId)
    .order("position", { ascending: true });
  if (!pages) return;

  const index = pages.findIndex((p) => p.id === pageId);
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || swapIndex < 0 || swapIndex >= pages.length) return;

  const a = pages[index];
  const b = pages[swapIndex];
  await db.from("pages").update({ position: b.position }).eq("id", a.id);
  await db.from("pages").update({ position: a.position }).eq("id", b.id);
  revalidatePath(`/admin/chapters/${chapterId}`);
}

export type SavePageResult = { error: string | null };

export async function savePage(
  chapterId: string,
  pageId: string,
  data: { title: string; content: Json; videoUrl: string }
): Promise<SavePageResult> {
  await requireAdmin();
  if (!data.title.trim()) {
    return { error: "Title is required." };
  }

  const db = createAdminClient();
  await db
    .from("pages")
    .update({
      title: data.title.trim(),
      content: data.content,
      video_url: data.videoUrl.trim() || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", pageId);

  revalidatePath(`/admin/chapters/${chapterId}/pages/${pageId}`);
  revalidatePath(`/course/${chapterId}/${pageId}`);
  return { error: null };
}

export async function uploadLessonImageAction(
  formData: FormData
): Promise<{ url: string } | { error: string }> {
  await requireAdmin();
  const file = formData.get("image");
  if (!(file instanceof File)) {
    return { error: "Choose an image to upload." };
  }
  return uploadLessonImage(file);
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createForumCategory(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;

  const db = createAdminClient();
  const { data: existing } = await db
    .from("forum_categories")
    .select("position")
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();

  const baseSlug = slugify(name) || "category";
  let slug = baseSlug;
  let suffix = 1;
  while (true) {
    const { data: clash } = await db
      .from("forum_categories")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    if (!clash) break;
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }

  await db
    .from("forum_categories")
    .insert({ name, slug, position: (existing?.position ?? -1) + 1 });
  revalidatePath("/admin/forum");
  revalidatePath("/community");
}

export async function renameForumCategory(categoryId: string, formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;

  const db = createAdminClient();
  await db.from("forum_categories").update({ name }).eq("id", categoryId);
  revalidatePath("/admin/forum");
  revalidatePath("/community");
}

export async function deleteForumCategory(categoryId: string) {
  await requireAdmin();
  const db = createAdminClient();
  await db.from("forum_categories").delete().eq("id", categoryId);
  revalidatePath("/admin/forum");
  revalidatePath("/community");
}

export async function reorderForumCategory(categoryId: string, direction: "up" | "down") {
  await requireAdmin();
  const db = createAdminClient();
  const { data: categories } = await db
    .from("forum_categories")
    .select("id, position")
    .order("position", { ascending: true });
  if (!categories) return;

  const index = categories.findIndex((c) => c.id === categoryId);
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || swapIndex < 0 || swapIndex >= categories.length) return;

  const a = categories[index];
  const b = categories[swapIndex];
  await db.from("forum_categories").update({ position: b.position }).eq("id", a.id);
  await db.from("forum_categories").update({ position: a.position }).eq("id", b.id);
  revalidatePath("/admin/forum");
  revalidatePath("/community");
}
