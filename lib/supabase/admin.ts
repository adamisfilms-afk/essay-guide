import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/database.types";

let client: ReturnType<typeof createSupabaseClient<Database>> | null = null;

/**
 * Service-role Supabase client — bypasses RLS entirely. All 12+ app tables
 * have RLS enabled with no policies (default-deny), so this is the only
 * client that can read/write them. Server-only; never import from a
 * Client Component.
 */
export function createAdminClient() {
  if (client) return client;

  client = createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );

  return client;
}
