"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/auth/PasswordInput";
import Link from "next/link";

export function PasswordStep({
  email,
  onSubmit,
}: {
  email: string;
  onSubmit: (password: string) => void;
}) {
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    onSubmit(password);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-4">
      <Input
        type="email"
        value={email}
        readOnly
        className="h-11 bg-neutral-100 text-base text-neutral-700"
      />

      <PasswordInput value={password} onChange={setPassword} />

      <div className="text-left text-sm">
        <Link
          href="/forgot-password"
          className="font-semibold text-indigo-500 hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      <Button
        type="submit"
        className="h-11 w-full bg-black text-base font-semibold text-white hover:bg-neutral-900"
      >
        Continue
      </Button>

      <p className="mt-2 text-center text-sm text-neutral-500">
        Don’t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-indigo-500 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </form>
  );
}
