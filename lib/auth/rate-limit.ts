import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

const WINDOW_MINUTES = 15;
const MAX_PER_EMAIL = 5;
const MAX_PER_IP = 20;

export type AttemptKind = "request" | "verify";

/**
 * Logs the attempt and returns whether it should be allowed. Checked
 * *before* doing the expensive/sensitive work (sending an email, hashing
 * a guess) so abuse is cheap to reject.
 */
export async function checkRateLimit(
  email: string,
  ip: string,
  kind: AttemptKind
): Promise<{ allowed: boolean }> {
  const db = createAdminClient();
  const since = new Date(Date.now() - WINDOW_MINUTES * 60 * 1000).toISOString();

  const [{ count: emailCount }, { count: ipCount }] = await Promise.all([
    db
      .from("login_attempts")
      .select("*", { count: "exact", head: true })
      .eq("email", email)
      .eq("kind", kind)
      .gte("created_at", since),
    db
      .from("login_attempts")
      .select("*", { count: "exact", head: true })
      .eq("ip", ip)
      .eq("kind", kind)
      .gte("created_at", since),
  ]);

  await db.from("login_attempts").insert({ email, ip, kind });

  const allowed = (emailCount ?? 0) < MAX_PER_EMAIL && (ipCount ?? 0) < MAX_PER_IP;
  return { allowed };
}
