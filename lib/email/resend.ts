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

const SUBMIT_ESSAY_EMAIL = "hello@theessayguide.com";

export async function sendPurchaseConfirmationEmail(
  email: string,
  options: {
    productName: string;
    feedbackCredits: number;
    grantsMockExam: boolean;
    loginUrl: string;
  }
) {
  const resend = getClient();
  const from = process.env.RESEND_FROM_EMAIL ?? "The Essay Guide <onboarding@resend.dev>";
  const { productName, feedbackCredits, grantsMockExam, loginUrl } = options;

  const includesFeedback = feedbackCredits > 0 || grantsMockExam;
  const feedbackLine = grantsMockExam
    ? "Your purchase includes 2 essays with feedback."
    : `Your purchase includes ${feedbackCredits} essay feedback credit${feedbackCredits > 1 ? "s" : ""}.`;

  const lines = [
    `Thanks for your purchase — ${productName}!`,
    "",
    `You now have access to The Essay Guide. Sign in anytime at ${loginUrl} using this email address (${email}) — we'll send you a one-time login code, no password needed.`,
  ];

  if (includesFeedback) {
    lines.push(
      "",
      feedbackLine,
      `To get your feedback, email your essay (PDF or DOCX) to ${SUBMIT_ESSAY_EMAIL} and we'll get back to you.`
    );
  }

  const text = lines.join("\n");

  if (!resend) {
    console.error(
      `[email] RESEND_API_KEY not set — would have sent purchase confirmation to ${email}`
    );
    return;
  }

  const { error } = await resend.emails.send({
    from,
    to: email,
    subject: `Your purchase is confirmed — ${productName}`,
    text,
  });

  if (error) {
    console.error("[email] purchase confirmation send failed", error);
  }
}
