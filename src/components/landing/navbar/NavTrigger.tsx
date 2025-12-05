"use client";

import { ChevronDown } from "lucide-react";

type Props = {
  label: string;
  active: boolean;
  onOpen: () => void;
};

export function NavTrigger({ label, active, onOpen }: Props) {
  return (
    <button
      type="button"
      onMouseEnter={onOpen}
      className={`group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground ${
        active ? "text-foreground" : ""
      }`}
    >
      <span>{label}</span>
      <ChevronDown
        className={`h-4 w-4 transition-transform ${
          active ? "rotate-180" : ""
        }`}
      />
    </button>
  );
}
