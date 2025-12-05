"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";

export function VerifyCodeInput({
  email,
  onContinue,
  onResend,
}: {
  email: string;
  onContinue: (code: string) => void;
  onResend?: () => void;
}) {
  const [code, setCode] = useState("");
  const [isResending, setIsResending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length === 6) onContinue(code);
  };

  const handleResend = async () => {
    if (!onResend) return;
    try {
      setIsResending(true);
      await onResend();
    } finally {
      setIsResending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-5">
      <div className="text-sm text-muted-foreground">
        Enter the 6-digit code sent to{" "}
        <span className="font-medium text-foreground">{email}</span>
      </div>

      <div className="flex w-full justify-center">
        <InputOTP
          maxLength={6}
          value={code}
          onChange={setCode}
          onComplete={onContinue}
          autoFocus
          aria-label="One-time code"
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>

      <Button
        type="submit"
        className="h-11 w-full bg-black text-base font-semibold text-white hover:bg-neutral-900 transition-all disabled:opacity-60"
        disabled={code.length !== 6}
      >
        Continue
      </Button>

      <p className="text-sm text-muted-foreground">
        Didn’t receive a code?{" "}
        <button
          type="button"
          onClick={handleResend}
          disabled={isResending}
          className={`font-semibold ${
            isResending
              ? "text-muted-foreground"
              : "text-[var(--brand)] hover:underline"
          }`}
        >
          {isResending ? "Resending..." : "Resend"}
        </button>
      </p>

      <button
        type="button"
        className="text-sm font-semibold text-[var(--brand)] hover:underline"
        onClick={() => window.location.reload()}
      >
        Go back
      </button>
    </form>
  );
}
