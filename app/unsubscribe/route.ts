import { NextResponse } from "next/server";
import { verifyUnsubscribeToken } from "@/lib/notifications/unsubscribe";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  const verified = token ? await verifyUnsubscribeToken(token) : null;

  if (!verified) {
    return new NextResponse("This unsubscribe link is invalid or has expired.", {
      status: 400,
    });
  }

  const db = createAdminClient();
  if (verified.kind === "announcements") {
    await db
      .from("notification_prefs")
      .upsert({ user_id: verified.userId, announcements: false }, { onConflict: "user_id" });
  } else {
    await db
      .from("notification_prefs")
      .upsert({ user_id: verified.userId, replies: false }, { onConflict: "user_id" });
  }

  const label = verified.kind === "announcements" ? "announcement" : "reply";
  return new NextResponse(
    `You've been unsubscribed from ${label} emails. You can re-enable this anytime from your account settings.`,
    { status: 200, headers: { "Content-Type": "text/plain" } }
  );
}
