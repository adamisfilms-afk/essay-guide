"use client";

import { useActionState } from "react";
import { createThread, type CreateThreadResult } from "@/app/(app)/community/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const initialState: CreateThreadResult = { error: null };

export function NewThreadForm({ categoryId, isAdmin }: { categoryId: string; isAdmin: boolean }) {
  const [state, formAction, pending] = useActionState(
    createThread.bind(null, categoryId),
    initialState
  );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" required />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="body">Message</Label>
        <textarea
          id="body"
          name="body"
          required
          rows={6}
          className="rounded-md border border-line bg-surface px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </div>
      {isAdmin && (
        <div className="flex items-center gap-2">
          <Checkbox id="announcement" name="announcement" />
          <Label htmlFor="announcement">
            Post as announcement (emails all students)
          </Label>
        </div>
      )}
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Posting…" : "Post thread"}
      </Button>
      {state.error && <p className="text-sm text-danger">{state.error}</p>}
    </form>
  );
}
