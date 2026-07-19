import Link from "next/link";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";
import { Card } from "@/components/ui/card";
import { NewThreadForm } from "@/app/(app)/community/[categoryId]/new/new-thread-form";

export default async function NewThreadPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;
  const db = createAdminClient();
  const session = await getSession();

  const { data: category } = await db
    .from("forum_categories")
    .select("id, name")
    .eq("id", categoryId)
    .maybeSingle();

  if (!category) notFound();

  return (
    <section className="mx-auto flex max-w-[720px] flex-col gap-6 px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-1">
        <Link href={`/community/${categoryId}`} className="text-sm text-ink-600 hover:text-brand-700">
          &larr; {category.name}
        </Link>
        <h1 className="text-3xl text-ink-900">New thread</h1>
      </div>

      <Card className="p-6 shadow-sm">
        <NewThreadForm categoryId={categoryId} isAdmin={session?.role === "admin"} />
      </Card>
    </section>
  );
}
