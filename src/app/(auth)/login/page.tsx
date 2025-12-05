 
"use client";
import { AuthCard } from "@/components/auth/AuthCard";
import { EmailStep } from "@/components/auth/EmailStep";
import { VerifyCodeInput } from "@/components/auth/VerifyCodeInput";
import { useState } from "react";

import { AuthFooter } from "@/components/auth/AuthFooter";
import { PasswordStep } from "@/components/auth/PasswordStep";
import { usePasswordLogin } from "@/hooks/usePasswordLogin";
import { useRequestCode } from "@/hooks/useRequestCode";
import { useVerifyCode } from "@/hooks/useVerifyCode";
import { toast } from "sonner";


export default function LoginPage() {
  const [step, setStep] = useState<"email" | "verify" | "password">("email");
  const [email, setEmail] = useState("");
  const [challenge, setChallenge] = useState("");

  const requestCode = useRequestCode(() => setStep("verify"));
  const verifyCode = useVerifyCode((ch) => {
    setChallenge(ch);
    setStep("password");
  });
  const passwordLogin = usePasswordLogin(() => {
    toast.success("Welcome back!");
  });

  return (
    <AuthCard
      title={
        step === "email"
          ? "Welcome"
          : step === "verify"
          ? "Verify Your Identity"
          : "Enter Your Password"
      }
      subtitle={
        step === "email"
          ? "Log in to STARMS AI to continue"
          : step === "verify"
          ? `We've sent a code to ${email}`
          : `Enter your password for ${email}`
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
          <AuthFooter mode="login" />
        </>
      )}

      {step === "verify" && (
        <>
          <VerifyCodeInput
            email={email}
            onContinue={(code) => verifyCode.mutate({ email, code })}
            onResend={() => requestCode.mutateAsync({ email })}
          />
          <AuthFooter mode="login" />
        </>
      )}

      {step === "password" && (
        <>
          <PasswordStep
            email={email}
            onSubmit={(password) =>
              passwordLogin.mutate({ challenge, password })
            }
          />
        </>
      )}
    </AuthCard>
  );
}
