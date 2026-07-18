"use client";

import { useActionState, useState } from "react";
import { verifyCode, type VerifyCodeResult } from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const initialState: VerifyCodeResult = { error: null };

export function VerifyForm({ email }: { email: string }) {
  const [code, setCode] = useState("");
  const [state, formAction, pending] = useActionState(verifyCode, initialState);

  return (
    <form action={formAction} className="flex flex-col items-start gap-4">
      <input type="hidden" name="email" value={email} />
      <input type="hidden" name="code" value={code} />
      <InputOTP maxLength={6} value={code} onChange={setCode}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <Button size="lg" type="submit" disabled={pending || code.length !== 6}>
        {pending ? "Verifying…" : "Verify and sign in"}
      </Button>
      {state.error && (
        <p className="text-sm text-danger" aria-live="polite">
          {state.error}
        </p>
      )}
    </form>
  );
}
