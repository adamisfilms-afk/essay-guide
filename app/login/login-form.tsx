"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { requestCode, type RequestCodeResult } from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: RequestCodeResult = { message: "", status: "invalid" };

export function LoginForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (prev: RequestCodeResult | null, formData: FormData) => {
      const result = await requestCode(prev, formData);
      if (result.status === "sent") {
        const email = String(formData.get("email") ?? "");
        router.push(`/login/verify?email=${encodeURIComponent(email)}`);
      }
      return result;
    },
    initialState
  );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
          autoComplete="email"
        />
      </div>
      <Button size="lg" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send login code"}
      </Button>
      {state.message && (
        <p className="text-sm text-ink-600" aria-live="polite">
          {state.message}
        </p>
      )}
    </form>
  );
}
