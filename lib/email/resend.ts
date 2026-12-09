import "server-only";
import { Resend } from "resend";
import { LIVE_WORKSHOP } from "@/lib/pricing/schedule";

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

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function sendPurchaseConfirmationEmail(
  email: string,
  options: {
    productName: string;
    feedbackCredits: number;
    grantsMockExam: boolean;
    grantsLiveWorkshop?: boolean;
    loginUrl: string | null;
  }
) {
  const resend = getClient();
  const from = process.env.RESEND_FROM_EMAIL ?? "The Essay Guide <onboarding@resend.dev>";
  const { productName, feedbackCredits, grantsMockExam, grantsLiveWorkshop, loginUrl } = options;
  const workshopLine = `Your purchase includes access to the live workshop on ${LIVE_WORKSHOP.label}. We'll email you the join link before the session, and it will also appear on your dashboard.`;

  const includesFeedback = feedbackCredits > 0 || grantsMockExam;
  const feedbackLine = grantsMockExam
    ? "Your purchase includes 2 essays with feedback."
    : `Your purchase includes ${feedbackCredits} essay feedback credit${feedbackCredits > 1 ? "s" : ""}.`;

  const lines = [`Thanks for your purchase — ${productName}!`];

  if (loginUrl) {
    lines.push(
      "",
      `You now have access to The Essay Guide. Sign in anytime at ${loginUrl} using this email address (${email}) — we'll send you a one-time login code, no password needed.`
    );
  }

  if (includesFeedback) {
    lines.push(
      "",
      feedbackLine,
      `To submit your essay, just reply to this email (or send a new one to ${SUBMIT_ESSAY_EMAIL}) with your essay attached as a PDF or DOCX, and we'll get back to you.`
    );
  }

  if (grantsLiveWorkshop) {
    lines.push("", workshopLine);
  }

  const text = lines.join("\n");

  const safeProductName = escapeHtml(productName);
  const safeEmail = escapeHtml(email);

  const loginBlock = loginUrl
    ? `
                <p style="margin: 0 0 20px; font-size: 15px; line-height: 1.6; color: #36394D;">
                  You now have access to The Essay Guide. Sign in anytime using this email address
                  (<strong>${safeEmail}</strong>) — we'll send you a one-time login code, no password needed.
                </p>
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="border-radius: 8px; background-color: #83B3AE;">
                      <a href="${escapeHtml(loginUrl)}" style="display: inline-block; padding: 12px 24px; font-size: 15px; font-weight: 600; color: #000000; text-decoration: none;">
                        Sign in &rarr;
                      </a>
                    </td>
                  </tr>
                </table>`
    : "";

  const feedbackBlock = includesFeedback
    ? `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: ${loginUrl ? "24px" : "0"} 0 0; background-color: #F1F7F6; border-radius: 10px;">
        <tr>
          <td style="padding: 20px 24px;">
            <p style="margin: 0 0 8px; font-size: 15px; line-height: 1.5; color: #12151A;">
              ${escapeHtml(feedbackLine)}
            </p>
            <p style="margin: 0; font-size: 15px; line-height: 1.5; color: #36394D;">
              To submit your essay, just reply to this email (or send a new one to
              <a href="mailto:${SUBMIT_ESSAY_EMAIL}" style="color: #547B77; font-weight: 600;">${SUBMIT_ESSAY_EMAIL}</a>)
              with your essay attached as a PDF or DOCX, and we'll get back to you.
            </p>
          </td>
        </tr>
      </table>`
    : "";

  const workshopBlock = grantsLiveWorkshop
    ? `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 24px 0 0; background-color: #F1F7F6; border-radius: 10px;">
        <tr>
          <td style="padding: 20px 24px;">
            <p style="margin: 0; font-size: 15px; line-height: 1.5; color: #12151A;">
              ${escapeHtml(workshopLine)}
            </p>
          </td>
        </tr>
      </table>`
    : "";

  const html = `
<!DOCTYPE html>
<html>
  <body style="margin: 0; padding: 0; background-color: #F8F6F6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #F8F6F6; padding: 32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 480px; background-color: #FFFFFF; border-radius: 14px; overflow: hidden;">
            <tr>
              <td style="padding: 32px 32px 8px;">
                <p style="margin: 0 0 4px; font-size: 13px; font-weight: 700; letter-spacing: 0.02em; color: #547B77; text-transform: uppercase;">
                  The Essay Guide
                </p>
                <h1 style="margin: 0 0 16px; font-size: 22px; line-height: 1.3; color: #12151A;">
                  Thanks for your purchase — ${safeProductName}!
                </h1>
                ${loginBlock}
                ${feedbackBlock}
                ${workshopBlock}
              </td>
            </tr>
            <tr>
              <td style="padding: 24px 32px 32px;">
                <p style="margin: 0; font-size: 13px; color: #6B6F7A;">
                  The Essay Guide &middot; theessayguide.com
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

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
    html,
  });

  if (error) {
    console.error("[email] purchase confirmation send failed", error);
  }
}
