import { getSession } from "@/lib/auth/session";
import { Card } from "@/components/ui/card";

export default async function DashboardPage() {
  const session = await getSession();

  return (
    <section className="mx-auto flex max-w-[1120px] flex-col gap-4 px-4 py-16 sm:px-6">
      <h1 className="text-3xl text-ink-900">Welcome back</h1>
      <Card className="p-6 shadow-sm">
        <p className="text-sm text-ink-600">
          Signed in as <strong>{session?.email}</strong> (role:{" "}
          {session?.role}). This is a placeholder &mdash; the real LMS
          dashboard lands in M4.
        </p>
      </Card>
    </section>
  );
}
