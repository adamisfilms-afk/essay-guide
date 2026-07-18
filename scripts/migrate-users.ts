/**
 * One-time import of purchaser emails/names from the previous platform's
 * export into `users` + `entitlements`. Never exposed as an endpoint —
 * run locally by the admin only.
 *
 * Usage:
 *   node --env-file=.env.local node_modules/.bin/tsx scripts/migrate-users.ts --file /path/to/export.csv
 *   node --env-file=.env.local node_modules/.bin/tsx scripts/migrate-users.ts --file /path/to/export.csv --commit
 *
 * Without --commit, prints a dry-run preview only. Nothing is written
 * until --commit is passed explicitly.
 */
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../lib/supabase/database.types";

type Row = { name: string; email: string; signUpDate: string };

function parseArgs() {
  const args = process.argv.slice(2);
  const fileIdx = args.indexOf("--file");
  const file = fileIdx >= 0 ? args[fileIdx + 1] : undefined;
  const commit = args.includes("--commit");
  if (!file) {
    console.error("Usage: tsx scripts/migrate-users.ts --file <path> [--commit]");
    process.exit(1);
  }
  return { file, commit };
}

function parseCsv(path: string): Row[] {
  const raw = readFileSync(path, "utf-8").trim();
  const [, ...lines] = raw.split("\n"); // skip header row
  return lines
    .filter((line) => line.trim().length > 0)
    .map((line) => {
      const [name, email, signUpDate] = line.split(",");
      return {
        name: name?.trim() ?? "",
        email: email?.trim().toLowerCase() ?? "",
        signUpDate: signUpDate?.trim() ?? "",
      };
    });
}

async function main() {
  const { file, commit } = parseArgs();
  const rows = parseCsv(file);

  const seen = new Set<string>();
  const malformed: Row[] = [];
  const duplicatesInFile: Row[] = [];
  const valid: Row[] = [];

  for (const row of rows) {
    if (!row.email.includes("@") || !row.name) {
      malformed.push(row);
      continue;
    }
    if (seen.has(row.email)) {
      duplicatesInFile.push(row);
      continue;
    }
    seen.add(row.email);
    valid.push(row);
  }

  console.log(`Parsed ${rows.length} rows from ${file}`);
  console.log(`  Valid:              ${valid.length}`);
  console.log(`  Malformed:          ${malformed.length}`);
  console.log(`  Duplicates in file: ${duplicatesInFile.length}`);
  if (malformed.length) {
    console.log("\nMalformed rows (skipped):");
    for (const r of malformed) console.log(`  ${JSON.stringify(r)}`);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    console.error("\nMissing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in env.");
    process.exit(1);
  }
  const db = createClient<Database>(supabaseUrl, serviceRoleKey);

  const { data: existing } = await db.from("users").select("email");
  const existingEmails = new Set((existing ?? []).map((u) => (u.email as string).toLowerCase()));
  const alreadyInDb = valid.filter((r) => existingEmails.has(r.email));
  const toInsert = valid.filter((r) => !existingEmails.has(r.email));

  console.log(`\n  Already in DB (skipped): ${alreadyInDb.length}`);
  console.log(`  New rows to insert:      ${toInsert.length}`);

  if (!commit) {
    console.log("\nDry run only — re-run with --commit to actually insert.");
    return;
  }

  console.log(`\nInserting ${toInsert.length} users + entitlements...`);
  for (const row of toInsert) {
    const { data: user, error: userError } = await db
      .from("users")
      .insert({ email: row.email, display_name: row.name, role: "student" })
      .select("id")
      .single();

    if (userError || !user) {
      console.error(`  FAILED (${row.email}): ${userError?.message}`);
      continue;
    }

    const { error: entError } = await db
      .from("entitlements")
      .insert({ user_id: user.id as string, source: "migration" });

    if (entError) {
      console.error(`  entitlement FAILED (${row.email}): ${entError.message}`);
    }
  }

  console.log("Done.");
}

main();
