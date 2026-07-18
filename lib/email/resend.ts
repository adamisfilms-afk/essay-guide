import "server-only";
import { Resend } from "resend";

let client: Resend | null = null;

function getClient() {
  if (!process.env.RESEND_API_KEY) return null;
  if (!client) client = new Resend(process.env.RESEND_API_KEY);
  return client;
}

export async function sendLoginCodeEmail(email: string, code: string) {
  const resend = getClient();
  const from = process.env.RESEND_FROM_EMAIL ?? "The Essay Guide <onboarding@resend.dev>";

  if (!resend) {
    console.error(
      `[email] RESEND_API_KEY not set — would have sent code ${code} to ${email}`
    );
    return;
  }

  const { error } = await resend.emails.send({
    from,
    to: email,
    subject: `Your login code: ${code}`,
    text: `Your one-time login code for The Essay Guide is ${code}. It expires in 10 minutes.`,
  });

  if (error) {
    console.error("[email] Resend send failed", error);
  }
}
