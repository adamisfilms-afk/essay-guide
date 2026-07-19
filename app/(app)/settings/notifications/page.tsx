import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { updateNotificationPrefs } from "@/app/(app)/settings/notifications/actions";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default async function NotificationSettingsPage() {
  const session = await getSession();
  const db = createAdminClient();
  const { data: prefs } = await db
    .from("notification_prefs")
    .select("announcements, replies")
    .eq("user_id", session!.sub)
    .maybeSingle();

  const announcements = prefs?.announcements ?? true;
  const replies = prefs?.replies ?? true;

  return (
    <section className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16 sm:py-24">
      <h1 className="text-3xl text-ink-900">Notification settings</h1>

      <Card className="p-6 shadow-sm">
        <form action={updateNotificationPrefs} className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Checkbox id="announcements" name="announcements" defaultChecked={announcements} />
            <Label htmlFor="announcements">Email me about admin announcements</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="replies" name="replies" defaultChecked={replies} />
            <Label htmlFor="replies">Email me when someone replies to my thread</Label>
          </div>
          <Button type="submit" className="self-start">
            Save preferences
          </Button>
        </form>
      </Card>
    </section>
  );
}
