"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";

export async function updateNotificationPrefs(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const db = createAdminClient();
  await db.from("notification_prefs").upsert(
    {
      user_id: session.sub,
      announcements: formData.get("announcements") === "on",
      replies: formData.get("replies") === "on",
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );

  revalidatePath("/settings/notifications");
}
