"use client";
import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { EmailStep } from "@/components/auth/EmailStep";
import { VerifyCodeInput } from "@/components/auth/VerifyCodeInput";
import { ChangePasswordStep } from "@/components/auth/ChangePasswordStep";
import { AuthFooter } from "@/components/auth/AuthFooter";
import { useRequestCode } from "@/hooks/useRequestCode";
import { useVerifyCode } from "@/hooks/useVerifyCode";
import { usePasswordSet } from "@/hooks/usePasswordSet";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"email" | "verify" | "password">("email");
  const [email, setEmail] = useState("");
  const [challenge, setChallenge] = useState("");

  const requestCode = useRequestCode(() => setStep("verify"));
  const verifyCode = useVerifyCode((ch) => {
    setChallenge(ch);
    setStep("password");
  });
  const passwordSet = usePasswordSet(() => {
    toast.success("Password has been reset successfully!");
    window.location.href = "/login";
  });

  return (
    <AuthCard
      title={
        step === "email"
          ? "Forgot Your Password?"
          : step === "verify"
          ? "Verify Your Identity"
          : "Set New Password"
      }
      subtitle={
        step === "email"
          ? "Enter your email to receive a password reset code."
          : step === "verify"
          ? `We've sent a 6-digit code to ${email}`
          : "Enter and confirm your new password."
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
          <AuthFooter mode="forgot" />
        </>
      )}

      {step === "verify" && (
        <>
          <VerifyCodeInput
            email={email}
            onContinue={(code) => verifyCode.mutate({ email, code })}
            onResend={() => requestCode.mutateAsync({ email })}
          />
          <AuthFooter mode="forgot" />
        </>
      )}

      {step === "password" && (
        <>
          <ChangePasswordStep
            onSubmit={(data) =>
              passwordSet.mutate({
                challenge,
                new_password: data.new_password,
              })
            }
          />
          <AuthFooter mode="forgot" />
        </>
      )}
    </AuthCard>
  );
}
