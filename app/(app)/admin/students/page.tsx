import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { grantAccess, revokeAccess } from "@/app/(app)/admin/students/actions";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function AdminStudentsPage() {
  const db = createAdminClient();
  const { data: students } = await db
    .from("users")
    .select(
      "id, email, display_name, created_at, role, entitlements(source), feedback_credits(remaining)"
    )
    .eq("role", "student")
    .order("created_at", { ascending: false });

  return (
    <section className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-16 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl text-ink-900">Students</h1>
        <Button variant="outline" nativeButton={false} render={<Link href="/admin/students/import">Import CSV</Link>} />
      </div>

      <Card className="overflow-x-auto p-0 shadow-sm">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-line text-ink-600">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Joined</th>
              <th className="px-4 py-3 font-medium">Access</th>
              <th className="px-4 py-3 font-medium">Feedback credits</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {(students ?? []).map((student) => {
              const hasAccess = !!student.entitlements;
              const credits = (student.feedback_credits ?? []).reduce(
                (sum, c) => sum + c.remaining,
                0
              );
              return (
                <tr key={student.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 text-ink-900">{student.display_name ?? "—"}</td>
                  <td className="px-4 py-3 text-ink-600">{student.email}</td>
                  <td className="px-4 py-3 text-ink-600">
                    {new Date(student.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    {hasAccess ? (
                      <span className="text-brand-700">
                        Yes ({student.entitlements!.source})
                      </span>
                    ) : (
                      <span className="text-ink-400">No</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-ink-600">{credits}</td>
                  <td className="px-4 py-3 text-right">
                    {hasAccess ? (
                      <form action={revokeAccess.bind(null, student.id)}>
                        <Button variant="ghost" size="sm" type="submit">
                          Revoke
                        </Button>
                      </form>
                    ) : (
                      <form action={grantAccess.bind(null, student.id)}>
                        <Button variant="ghost" size="sm" type="submit">
                          Grant
                        </Button>
                      </form>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </section>
  );
}
