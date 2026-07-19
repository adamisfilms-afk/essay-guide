"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";

export async function updateDisplayName(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const displayName = String(formData.get("display_name") ?? "").trim();
  if (!displayName) return;

  const db = createAdminClient();
  await db.from("users").update({ display_name: displayName }).eq("id", session.sub);

  revalidatePath("/settings/account");
}
