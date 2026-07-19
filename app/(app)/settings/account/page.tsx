import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { updateDisplayName } from "@/app/(app)/settings/account/actions";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default async function AccountSettingsPage() {
  const session = await getSession();
  const db = createAdminClient();
  const { data: user } = await db
    .from("users")
    .select("email, display_name")
    .eq("id", session!.sub)
    .maybeSingle();

  return (
    <section className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16 sm:py-24">
      <h1 className="text-3xl text-ink-900">Account</h1>

      <Card className="flex flex-col gap-4 p-6 shadow-sm">
        <div className="flex flex-col gap-1.5">
          <Label>Email</Label>
          <p className="text-sm text-ink-600">{user?.email}</p>
        </div>

        <form action={updateDisplayName} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="display_name">Display name</Label>
            <Input
              id="display_name"
              name="display_name"
              defaultValue={user?.display_name ?? ""}
              placeholder="Your name"
              required
            />
          </div>
          <Button type="submit" className="self-start">
            Save
          </Button>
        </form>
      </Card>
    </section>
  );
}
