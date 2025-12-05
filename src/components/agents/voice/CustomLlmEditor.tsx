"use client";

import { Input } from "@/components/ui/input";

export default function CustomLlmEditor({
  customUrl,
  setCustomUrl,
}: {
  customUrl: string;
  setCustomUrl: (v: string) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="text-sm font-medium">Custom LLM URL</div>
      <Input
        placeholder="https://replace-with-your-llm-url.com"
        value={customUrl}
        onChange={(e) => setCustomUrl(e.target.value)}
      />
      <div className="pt-1 text-xs text-muted-foreground">
        Fully customize response generation with your LLM.
      </div>
    </div>
  );
}
