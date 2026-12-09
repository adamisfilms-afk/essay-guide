import "server-only";
import { put } from "@vercel/blob";
import { Resend } from "resend";
import { createAdminClient } from "@/lib/supabase/admin";

const ALLOWED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
];

// Vercel caps a function's request body at 4.5 MB, so this is the most a
// single upload can be (next.config.ts allows the request through).
export const MAX_ESSAY_BYTES = 4 * 1024 * 1024;

export type UploadEssayResult = { error: string | null };

export async function uploadEssayForUser(
  userId: string,
  userEmail: string,
  file: File
): Promise<UploadEssayResult> {
  if (!file || file.size === 0) {
    return { error: "Choose a PDF or DOCX file to upload." };
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { error: "Only PDF or DOCX files are accepted." };
  }
  if (file.size > MAX_ESSAY_BYTES) {
    return { error: "That file is over 4 MB. Please upload a smaller PDF or DOCX." };
  }

  const db = createAdminClient();
  const { data: credit } = await db
    .from("feedback_credits")
    .select("id, remaining")
    .eq("user_id", userId)
    .gt("remaining", 0)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (!credit) {
    return { error: "You don't have any feedback credits remaining." };
  }

  const content = Buffer.from(await file.arrayBuffer());
  const blob = await put(`essay-uploads/${userId}/${Date.now()}-${file.name}`, content, {
    access: "private",
    contentType: file.type,
  });

  await db
    .from("feedback_credits")
    .update({ remaining: credit.remaining - 1 })
    .eq("id", credit.id);

  await notifyOwnerOfUpload(userEmail, file.name, content, blob.pathname);

  return { error: null };
}

async function notifyOwnerOfUpload(
  studentEmail: string,
  filename: string,
  content: Buffer,
  storedPath: string
) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL ?? "The Essay Guide <onboarding@resend.dev>";
  const ownerEmail = process.env.OWNER_EMAIL;

  if (!apiKey || !ownerEmail) {
    console.error(
      `[essay upload] RESEND_API_KEY or OWNER_EMAIL not set — would have notified about ${filename} from ${studentEmail}`
    );
    return;
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: ownerEmail,
    subject: `Essay feedback upload — ${studentEmail}`,
    replyTo: studentEmail,
    text:
      `${studentEmail} uploaded an essay for feedback: ${filename} (attached).\n\n` +
      `A copy is also stored in the private Vercel Blob store at ${storedPath}.\n` +
      `Reply to this email to answer the student directly.`,
    attachments: [{ filename, content }],
  });

  if (error) {
    console.error("[essay upload] owner notification failed", error);
  }
}
