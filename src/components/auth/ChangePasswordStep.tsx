"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { Check } from "lucide-react";

interface ChangePasswordStepProps {
  onSubmit: (data: { new_password: string; new_password2: string }) => void;
}

export function ChangePasswordStep({ onSubmit }: ChangePasswordStepProps) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [valid, setValid] = useState({
    length: false,
    lower: false,
    upper: false,
    number: false,
  });

  useEffect(() => {
    setValid({
      length: password.length >= 8,
      lower: /[a-z]/.test(password),
      upper: /[A-Z]/.test(password),
      number: /\d/.test(password),
    });
  }, [password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      valid.length &&
      valid.lower &&
      valid.upper &&
      valid.number &&
      password === confirm
    ) {
      onSubmit({ new_password: password, new_password2: password });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-4 w-full">
      <div className="flex flex-col gap-3">
        <label className="text-left text-sm font-medium text-neutral-600">
          <p className="mb-2">New password*</p>
          <PasswordInput
            value={password}
            onChange={setPassword}
            placeholder="Enter new password"
          />
        </label>

        <label className="text-left text-sm font-medium text-neutral-600">
          <p className="mb-2">Re-enter new password*</p>
          <PasswordInput
            value={confirm}
            onChange={setConfirm}
            placeholder="Re-enter new password"
          />
        </label>
      </div>

      <div className="rounded-lg border bg-neutral-50 p-3 text-sm">
        <p className="mb-2 font-medium text-neutral-600">
          Your password must contain:
        </p>
        <ul className="space-y-1 text-sm">
          <PasswordRule ok={valid.length} text="At least 8 characters" />
          <PasswordRule ok={valid.lower} text="Lower case letters (a-z)" />
          <PasswordRule ok={valid.upper} text="Upper case letters (A-Z)" />
          <PasswordRule ok={valid.number} text="Numbers (0-9)" />
        </ul>
      </div>

      <Button
        type="submit"
        className="mt-2 h-11 w-full rounded-md bg-black py-2 text-base font-semibold text-white hover:bg-neutral-800"
        disabled={
          !(
            valid.length &&
            valid.lower &&
            valid.upper &&
            valid.number &&
            password === confirm
          )
        }
      >
        Reset password
      </Button>
    </form>
  );
}

function PasswordRule({ ok, text }: { ok: boolean; text: string }) {
  return (
    <li
      className={`flex items-center gap-2 ${
        ok ? "text-green-500" : "text-neutral-400"
      }`}
    >
      <Check className="h-4 w-4" />
      {text}
    </li>
  );
}
