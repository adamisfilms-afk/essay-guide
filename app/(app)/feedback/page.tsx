import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { Card } from "@/components/ui/card";
import { EssayUploadForm } from "@/app/checkout/success/essay-upload-form";

export default async function FeedbackPage() {
  const session = await getSession();
  const db = createAdminClient();

  const { data: credits } = await db
    .from("feedback_credits")
    .select("remaining")
    .eq("user_id", session!.sub);

  const remaining = (credits ?? []).reduce((sum, c) => sum + c.remaining, 0);

  return (
    <section className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16 sm:py-24">
      <h1 className="text-3xl text-ink-900">Essay feedback</h1>
      <Card className="flex flex-col gap-4 p-6 shadow-sm">
        <p className="text-sm text-ink-600">
          Remaining credits: <strong className="text-ink-900">{remaining}</strong>
        </p>
        {remaining > 0 ? (
          <EssayUploadForm />
        ) : (
          <p className="text-sm text-ink-600">
            No credits remaining &mdash; purchase a feedback pack to submit
            another essay.
          </p>
        )}
      </Card>
    </section>
  );
}
