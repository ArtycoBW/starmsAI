"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { PasswordRequirements } from "@/components/auth/PasswordRequirements";

export function PasswordSetStep({
  email,
  onSubmit,
}: {
  email: string;
  onSubmit: (password: string) => void;
}) {
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(password);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-4">
      <Input
        value={email}
        readOnly
        className="h-11 bg-neutral-100 text-base text-neutral-700"
      />
      <PasswordInput value={password} onChange={setPassword} />
      <PasswordRequirements password={password} />
      <Button
        type="submit"
        className="h-11 w-full bg-black text-base font-semibold text-white hover:bg-neutral-900 transition-all"
      >
        Continue
      </Button>
      <p className="text-sm font-semibold text-indigo-500 cursor-pointer hover:underline text-center">
        Go back
      </p>
    </form>
  );
}
