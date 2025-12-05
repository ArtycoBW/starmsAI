"use client";
import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { EmailStep } from "@/components/auth/EmailStep";
import { VerifyCodeInput } from "@/components/auth/VerifyCodeInput";
import { PasswordSetStep } from "@/components/auth/PasswordSetStep";
import { AuthFooter } from "@/components/auth/AuthFooter";
import { useRequestCode } from "@/hooks/useRequestCode";
import { useVerifyCode } from "@/hooks/useVerifyCode";
import { usePasswordSet } from "@/hooks/usePasswordSet";
import { toast } from "sonner";

export default function RegisterPage() {
  const [step, setStep] = useState<"email" | "verify" | "password">("email");
  const [email, setEmail] = useState("");
  const [challenge, setChallenge] = useState("");

  const requestCode = useRequestCode(() => setStep("verify"));
  const verifyCode = useVerifyCode((ch) => {
    setChallenge(ch);
    setStep("password");
  });
  const passwordSet = usePasswordSet(() => {
    toast.success("Account successfully created!");
    window.location.href = "/login";
  });

  return (
    <AuthCard
      title={
        step === "email"
          ? "Create Your Account"
          : step === "verify"
          ? "Verify Your Identity"
          : "Create Your Account"
      }
      subtitle={
        step === "email"
          ? "Sign up to STARMS AI to continue."
          : step === "verify"
          ? `We've sent a code to ${email}`
          : `Set your password for STARMS AI to continue`
      }
    >
      {step === "email" && (
        <>
          <EmailStep
            onContinue={(em) => {
              setEmail(em);
              requestCode.mutate({ email: em });
            }}
          />
          <AuthFooter mode="register" />
        </>
      )}

      {step === "verify" && (
        <>
          <VerifyCodeInput
            email={email}
            onContinue={(code) => verifyCode.mutate({ email, code })}
            onResend={() => requestCode.mutateAsync({ email })}
          />
          <AuthFooter mode="register" />
        </>
      )}

      {step === "password" && (
        <>
          <PasswordSetStep
            email={email}
            onSubmit={(password) =>
              passwordSet.mutate({ challenge, new_password: password })
            }
          />
          <AuthFooter mode="register" />
        </>
      )}
    </AuthCard>
  );
}
