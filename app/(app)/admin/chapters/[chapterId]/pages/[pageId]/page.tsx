import Link from "next/link";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { PageEditorForm } from "@/app/(app)/admin/chapters/[chapterId]/pages/[pageId]/page-editor-form";

export default async function AdminPageEditorPage({
  params,
}: {
  params: Promise<{ chapterId: string; pageId: string }>;
}) {
  const { chapterId, pageId } = await params;
  const db = createAdminClient();

  const { data: page } = await db
    .from("pages")
    .select("id, title, content, video_url")
    .eq("id", pageId)
    .maybeSingle();

  if (!page) notFound();

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-16 sm:px-6">
      <Link href={`/admin/chapters/${chapterId}`} className="text-sm text-ink-600 hover:text-brand-700">
        &larr; Back to lessons
      </Link>

      <PageEditorForm
        chapterId={chapterId}
        pageId={pageId}
        initialTitle={page.title}
        initialContent={(page.content as object) ?? { type: "doc", content: [] }}
        initialVideoUrl={page.video_url ?? ""}
      />
    </section>
  );
}
