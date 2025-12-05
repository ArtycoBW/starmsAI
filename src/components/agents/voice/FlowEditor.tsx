"use client";

import { Button } from "@/components/ui/button";
import { LabeledInput } from "@/components/agents/voice/shared/LabeledInput";
import { GitBranch, Mic } from "lucide-react";
import Image from "next/image";

export default function FlowEditor() {
  return (
    <div className="h-full">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-sm font-medium flex items-center gap-2">
          <GitBranch className="h-4 w-4" /> Conversation Flow
        </div>
        <Button size="sm" variant="outline">Open Flow Builder</Button>
      </div>

      <div className="h-[560px] rounded-lg border border-dashed border-border grid place-items-center text-xs text-muted-foreground">
        Flow canvas
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <LabeledInput label="Global Prompt" placeholder="Enter your global prompt here" />
        <div className="space-y-1.5">
          <div className="text-xs text-muted-foreground">Language</div>
          <div className="flex items-center gap-2 rounded-md border px-3 py-2 text-xs">
            <Image src="https://flagcdn.com/w20/us.png" alt="en" width={16} height={12} className="rounded-[2px]" />
            English
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="text-xs text-muted-foreground">Voice</div>
          <div className="flex items-center gap-2 rounded-md border px-3 py-2 text-xs">
            <Mic className="h-3.5 w-3.5" />
            Cimo
          </div>
        </div>
      </div>
    </div>
  );
}
