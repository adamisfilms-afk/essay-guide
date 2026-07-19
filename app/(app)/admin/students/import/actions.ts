"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { parseStudentsCsv, type ImportRow } from "@/lib/admin/csv-import";

async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    throw new Error("Forbidden");
  }
  return session;
}

export type PreviewState = {
  rows: ImportRow[];
  rawCsv: string;
  error: string | null;
};

async function existingEmailSet(db: ReturnType<typeof createAdminClient>) {
  const { data } = await db.from("users").select("email");
  return new Set((data ?? []).map((u) => u.email.toLowerCase()));
}

export async function previewImport(
  _prev: PreviewState,
  formData: FormData
): Promise<PreviewState> {
  await requireAdmin();
  const file = formData.get("csv");
  if (!(file instanceof File) || file.size === 0) {
    return { rows: [], rawCsv: "", error: "Choose a CSV file." };
  }

  const text = await file.text();
  const db = createAdminClient();
  const rows = parseStudentsCsv(text, await existingEmailSet(db));

  return { rows, rawCsv: text, error: null };
}

export type CommitState = {
  inserted: number;
  error: string | null;
};

export async function commitImport(
  _prev: CommitState,
  formData: FormData
): Promise<CommitState> {
  await requireAdmin();
  const rawCsv = String(formData.get("rawCsv") ?? "");
  if (!rawCsv) {
    return { inserted: 0, error: "Nothing to import." };
  }

  const db = createAdminClient();
  const rows = parseStudentsCsv(rawCsv, await existingEmailSet(db));
  const toInsert = rows.filter((r) => r.status === "valid");

  let inserted = 0;
  for (const row of toInsert) {
    const { data: user, error: userError } = await db
      .from("users")
      .insert({ email: row.email, display_name: row.name, role: "student" })
      .select("id")
      .single();

    if (userError || !user) continue;

    await db.from("entitlements").insert({ user_id: user.id, source: "migration" });
    inserted++;
  }

  revalidatePath("/admin/students");
  return { inserted, error: null };
}
