"use client";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { FileText } from "lucide-react";
import { useI18n } from "@/i18n";

export default function MultiPromptEditor({
  systemPrompt,
  setSystemPrompt,
}: {
  systemPrompt: string;
  setSystemPrompt: (v: string) => void;
}) {
  const { t } = useI18n();
  return (
    <>
      <Textarea
        placeholder={t("agent.page.prompt.placeholder")}
        className="min-h-[460px] resize-none"
        value={systemPrompt}
        onChange={(e) => setSystemPrompt(e.target.value)}
      />
      <div className="mt-6 space-y-3">
        <div className="text-sm font-medium">Welcome Message</div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <div className="text-xs text-muted-foreground">Who speaks first</div>
            <Select defaultValue="user_first">
              <SelectTrigger className="h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user_first">User speaks first</SelectItem>
                <SelectItem value="ai_first">AI speaks first</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <span className="text-xs text-muted-foreground">AI starts speaking after silence</span>
          <Switch />
        </div>
        <div className="mt-6 rounded-lg border border-border">
          <div className="flex items-center justify-between border-b border-border px-3 py-2">
            <div className="text-sm font-medium flex items-center gap-2">
              <FileText className="h-4 w-4" /> Prompt tree
            </div>
            <Button size="sm" variant="outline">Edit prompt tree</Button>
          </div>
          <div className="p-4 text-xs text-muted-foreground">
            (Preview) Welcome → Qualification → Not Qualified …
          </div>
        </div>
      </div>
    </>
  );
}
