"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";

async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    throw new Error("Forbidden");
  }
  return session;
}

export async function grantAccess(userId: string) {
  await requireAdmin();
  const db = createAdminClient();

  const { data: existing } = await db
    .from("entitlements")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (!existing) {
    await db.from("entitlements").insert({ user_id: userId, source: "manual" });
  }

  revalidatePath("/admin/students");
}

export async function revokeAccess(userId: string) {
  await requireAdmin();
  const db = createAdminClient();
  await db.from("entitlements").delete().eq("user_id", userId);
  revalidatePath("/admin/students");
}
