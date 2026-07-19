import "server-only";
import { Resend } from "resend";
import { createAdminClient } from "@/lib/supabase/admin";
import { createUnsubscribeToken } from "@/lib/notifications/unsubscribe";

const BATCH_SIZE = 100; // Resend's batch API limit per call.

function getClient() {
  if (!process.env.RESEND_API_KEY) return null;
  return new Resend(process.env.RESEND_API_KEY);
}

function getFrom() {
  return process.env.RESEND_FROM_EMAIL ?? "The Essay Guide <onboarding@resend.dev>";
}

async function unsubscribeFooter(
  baseUrl: string,
  userId: string,
  kind: "announcements" | "replies"
) {
  const token = await createUnsubscribeToken(userId, kind);
  const url = `${baseUrl}/unsubscribe?token=${token}`;
  return `\n\n---\nDon't want these emails? Unsubscribe: ${url}`;
}

/** Announcement fan-out — one Resend batch call per 100 recipients. */
export async function sendAnnouncementEmails(
  baseUrl: string,
  threadTitle: string,
  threadUrl: string
) {
  const resend = getClient();
  const db = createAdminClient();

  const { data: users } = await db.from("users").select("id, email");
  if (!users || users.length === 0) return;

  const { data: prefs } = await db
    .from("notification_prefs")
    .select("user_id, announcements");
  const optedOut = new Set(
    (prefs ?? []).filter((p) => p.announcements === false).map((p) => p.user_id)
  );

  const recipients = users.filter((u) => !optedOut.has(u.id));

  if (!resend) {
    console.error(
      `[email] RESEND_API_KEY not set — would have announced "${threadTitle}" to ${recipients.length} students`
    );
    return;
  }

  const from = getFrom();
  const emails = await Promise.all(
    recipients.map(async (user) => ({
      from,
      to: user.email,
      subject: `New announcement: ${threadTitle}`,
      text: `A new announcement was posted: ${threadTitle}\n\n${threadUrl}${await unsubscribeFooter(baseUrl, user.id, "announcements")}`,
    }))
  );

  for (let i = 0; i < emails.length; i += BATCH_SIZE) {
    const chunk = emails.slice(i, i + BATCH_SIZE);
    const { error } = await resend.batch.send(chunk);
    if (error) {
      console.error("[email] announcement batch send failed", error);
    }
  }
}

/** Notify a thread's original author when someone else replies. */
export async function notifyThreadAuthorOfReply(
  baseUrl: string,
  threadAuthorId: string,
  threadAuthorEmail: string,
  threadTitle: string,
  threadUrl: string
) {
  const db = createAdminClient();
  const { data: pref } = await db
    .from("notification_prefs")
    .select("replies")
    .eq("user_id", threadAuthorId)
    .maybeSingle();

  if (pref?.replies === false) return;

  const resend = getClient();
  const from = getFrom();
  const text = `Someone replied to your thread "${threadTitle}":\n\n${threadUrl}${await unsubscribeFooter(baseUrl, threadAuthorId, "replies")}`;

  if (!resend) {
    console.error(
      `[email] RESEND_API_KEY not set — would have notified ${threadAuthorEmail} of a reply to "${threadTitle}"`
    );
    return;
  }

  const { error } = await resend.emails.send({
    from,
    to: threadAuthorEmail,
    subject: `New reply: ${threadTitle}`,
    text,
  });

  if (error) {
    console.error("[email] reply notification failed", error);
  }
}
