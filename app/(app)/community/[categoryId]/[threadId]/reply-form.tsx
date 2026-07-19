"use client";

import { useRef } from "react";
import { createPost } from "@/app/(app)/community/actions";
import { Button } from "@/components/ui/button";

export function ReplyForm({ categoryId, threadId }: { categoryId: string; threadId: string }) {
  const formRef = useRef<HTMLFormElement>(null);

  async function action(formData: FormData) {
    await createPost(categoryId, threadId, formData);
    formRef.current?.reset();
  }

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-3">
      <textarea
        name="body"
        required
        rows={4}
        placeholder="Write a reply…"
        className="rounded-md border border-line bg-surface px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      <Button type="submit" className="self-start">
        Reply
      </Button>
    </form>
  );
}
