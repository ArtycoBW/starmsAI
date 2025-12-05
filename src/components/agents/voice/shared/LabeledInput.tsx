"use client";

import { Input } from "@/components/ui/input";

export function LabeledInput({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <div className="space-y-1.5">
      <div className="text-xs text-muted-foreground">{label}</div>
      <Input placeholder={placeholder} />
    </div>
  );
}
