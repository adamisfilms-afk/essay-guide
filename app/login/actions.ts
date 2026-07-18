"use server";

import { createHash, randomInt } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import { sendLoginCodeEmail } from "@/lib/email/resend";
import { createSession, clearSession } from "@/lib/auth/session";

const CODE_TTL_MINUTES = 10;

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function hashCode(code: string) {
  return createHash("sha256").update(code).digest("hex");
}

async function getClientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

export type RequestCodeResult = {
  message: string;
  status: "sent" | "invalid" | "rate_limited";
};

export async function requestCode(
  _prev: RequestCodeResult | null,
  formData: FormData
): Promise<RequestCodeResult> {
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  const NEUTRAL_MESSAGE =
    "If that email has access to The Essay Guide, we've sent a login code.";

  if (!email || !email.includes("@")) {
    return { message: "Enter a valid email address.", status: "invalid" };
  }

  const ip = await getClientIp();
  const { allowed } = await checkRateLimit(email, ip, "request");
  if (!allowed) {
    return {
      message: "Too many requests. Try again in a few minutes.",
      status: "rate_limited",
    };
  }

  const db = createAdminClient();
  const { data: user } = await db
    .from("users")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  // Neutral response either way — no user-enumeration leak.
  if (!user) {
    return { message: NEUTRAL_MESSAGE, status: "sent" };
  }

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const expiresAt = new Date(Date.now() + CODE_TTL_MINUTES * 60 * 1000).toISOString();

  await db.from("login_codes").insert({
    email,
    code_hash: hashCode(code),
    expires_at: expiresAt,
  });

  await sendLoginCodeEmail(email, code);

  return { message: NEUTRAL_MESSAGE, status: "sent" };
}

export type VerifyCodeResult = { error: string | null };

export async function verifyCode(
  _prev: VerifyCodeResult | null,
  formData: FormData
): Promise<VerifyCodeResult> {
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  const code = String(formData.get("code") ?? "").trim();

  if (!email || code.length !== 6) {
    return { error: "Enter the 6-digit code from your email." };
  }

  const ip = await getClientIp();
  const { allowed } = await checkRateLimit(email, ip, "verify");
  if (!allowed) {
    return { error: "Too many attempts. Try again in a few minutes." };
  }

  const db = createAdminClient();
  const { data: loginCode } = await db
    .from("login_codes")
    .select("id, code_hash, expires_at, consumed_at")
    .eq("email", email)
    .is("consumed_at", null)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (
    !loginCode ||
    new Date(loginCode.expires_at as string) < new Date() ||
    loginCode.code_hash !== hashCode(code)
  ) {
    return { error: "That code is invalid or has expired." };
  }

  const { data: user } = await db
    .from("users")
    .select("id, email, role")
    .eq("email", email)
    .maybeSingle();

  if (!user) {
    return { error: "That code is invalid or has expired." };
  }

  await db
    .from("login_codes")
    .update({ consumed_at: new Date().toISOString() })
    .eq("id", loginCode.id as string);

  await createSession({
    sub: user.id as string,
    email: user.email as string,
    role: user.role as "student" | "admin",
  });

  redirect("/dashboard");
}

export async function signOut() {
  await clearSession();
  redirect("/");
}
