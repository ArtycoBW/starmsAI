"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function EmailStep({
  onContinue,
}: {
  onContinue: (email: string) => void;
}) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onContinue(email.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-4">
      <Input
        type="email"
        placeholder="Email address*"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="h-11 text-base"
      />

      <Button
        type="submit"
        className="h-11 w-full text-base font-semibold text-white bg-[color:var(--brand)] hover:brightness-110 transition-all shadow-[0_4px_12px_rgba(79,70,229,0.22)]"
      >
        Continue
      </Button>

      <div className="flex items-center gap-3 pt-1 text-[11px] uppercase tracking-[0.16em] text-neutral-400">
        <span className="h-px flex-1 bg-neutral-200" />
        <span>Or continue with</span>
        <span className="h-px flex-1 bg-neutral-200" />
      </div>

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          className="h-11 flex-1 justify-center gap-1 border-neutral-300 bg-white text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
        >
          <span className="flex h-6 w-9 items-center justify-center">
            <Image
              src="/google.png"
              alt="Google"
              width={18}
              height={18}
              className="h-6 w-9"
              priority
            />
          </span>
        </Button>

        <Button
          type="button"
          className="h-11 flex-1 justify-center gap-2 bg-black text-sm font-semibold text-white hover:bg-neutral-900"
        >
          <span className="flex h-6 w-9 items-center justify-center">
            <Image
              src="/apple.png"
              alt="Apple"
              width={18}
              height={18}
              className="h-6 w-9 invert"
              priority
            />
          </span>
        </Button>
      </div>
    </form>
  );
}
