import Link from "next/link";
import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { getOverallProgress, getNextIncompletePage, getCourseOutline } from "@/lib/lms/progress";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function DashboardPage() {
  const session = await getSession();
  const db = createAdminClient();

  const [{ total, completed, percent }, next, outline, { data: credits }] = await Promise.all([
    getOverallProgress(session!.sub),
    getNextIncompletePage(session!.sub),
    getCourseOutline(session!.sub),
    db.from("feedback_credits").select("remaining").eq("user_id", session!.sub),
  ]);

  const remainingCredits = (credits ?? []).reduce((sum, c) => sum + c.remaining, 0);
  const nextPageTitle = next
    ? outline.chapters
        .find((c) => c.id === next.chapterId)
        ?.pages.find((p) => p.id === next.pageId)?.title
    : null;

  return (
    <section className="mx-auto flex max-w-[1120px] flex-col gap-6 px-4 py-16 sm:px-6">
      <h1 className="text-3xl text-ink-900">Welcome back, {session?.email}</h1>

      <Card className="flex flex-col gap-4 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-600">Overall progress</p>
          <p className="text-sm text-ink-900">
            {completed} / {total} lessons
          </p>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
          <div className="h-full bg-brand-500" style={{ width: `${percent}%` }} />
        </div>

        {total === 0 ? (
          <p className="text-sm text-ink-600">
            The course content isn&apos;t published yet &mdash; check back soon.
          </p>
        ) : (
          <Button
            className="self-start"
            nativeButton={false}
            render={
              <Link href={next ? `/course/${next.chapterId}/${next.pageId}` : "/course"}>
                {completed === 0 ? "Start the course" : "Continue where you left off"}
                {nextPageTitle ? ` — ${nextPageTitle}` : ""} &rarr;
              </Link>
            }
          />
        )}
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="flex flex-col gap-2 p-6 shadow-sm">
          <h2 className="text-lg text-ink-900">Community</h2>
          <p className="text-sm text-ink-600">Ask questions and connect with other students.</p>
          <Button
            variant="outline"
            className="self-start"
            nativeButton={false}
            render={<Link href="/community">Visit community</Link>}
          />
        </Card>

        {remainingCredits > 0 && (
          <Card className="flex flex-col gap-2 p-6 shadow-sm">
            <h2 className="text-lg text-ink-900">Essay feedback</h2>
            <p className="text-sm text-ink-600">
              You have {remainingCredits} credit{remainingCredits > 1 ? "s" : ""} remaining.
            </p>
            <Button
              variant="outline"
              className="self-start"
              nativeButton={false}
              render={<Link href="/feedback">Upload an essay</Link>}
            />
          </Card>
        )}
      </div>
    </section>
  );
}
