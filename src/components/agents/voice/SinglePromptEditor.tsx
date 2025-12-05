"use client";

import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/i18n";

export default function SinglePromptEditor({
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
      </div>
    </>
  );
}
