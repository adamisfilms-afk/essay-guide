"use client";

import { useActionState } from "react";
import { submitEssayUpload, type EssayUploadState } from "@/app/checkout/success/actions";
import { Button } from "@/components/ui/button";

const initialState: EssayUploadState = { error: null, success: false };

export function EssayUploadForm() {
  const [state, formAction, pending] = useActionState(submitEssayUpload, initialState);

  if (state.success) {
    return (
      <p className="text-sm text-ink-600">
        Uploaded! We&apos;ll email your feedback soon.
      </p>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <input
        type="file"
        name="essay"
        accept=".pdf,.docx"
        required
        onChange={(event) => {
          const input = event.currentTarget;
          const file = input.files?.[0];
          input.setCustomValidity(
            file && file.size > 4 * 1024 * 1024
              ? "That file is over 4 MB. Please upload a smaller PDF or DOCX."
              : ""
          );
          input.reportValidity();
        }}
        className="text-sm text-ink-600 file:mr-3 file:rounded-md file:border file:border-line file:bg-surface file:px-3 file:py-1.5 file:text-sm"
      />
      <p className="text-xs text-ink-400">PDF or DOCX, up to 4 MB.</p>
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Uploading…" : "Upload essay"}
      </Button>
      {state.error && (
        <p className="text-sm text-danger" aria-live="polite">
          {state.error}
        </p>
      )}
    </form>
  );
}
