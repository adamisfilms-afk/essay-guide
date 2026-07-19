"use server";

import { getSession } from "@/lib/auth/session";
import { uploadEssayForUser } from "@/lib/uploads/essay";

export type EssayUploadState = { error: string | null; success: boolean };

export async function submitEssayUpload(
  _prev: EssayUploadState,
  formData: FormData
): Promise<EssayUploadState> {
  const session = await getSession();
  if (!session) {
    return { error: "You must be signed in to upload.", success: false };
  }

  const file = formData.get("essay");
  if (!(file instanceof File)) {
    return { error: "Choose a PDF or DOCX file to upload.", success: false };
  }

  const result = await uploadEssayForUser(session.sub, session.email, file);
  if (result.error) {
    return { error: result.error, success: false };
  }

  return { error: null, success: true };
}
