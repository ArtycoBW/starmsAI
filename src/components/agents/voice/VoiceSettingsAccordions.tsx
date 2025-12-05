"use client";

import { Accordion } from "@/components/ui/accordion";
import Section from "@/components/agents/voice/shared/Section";
import { LabeledInput } from "@/components/agents/voice/shared/LabeledInput";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Mic, FileText, Phone, Beaker, Shield, Webhook } from "lucide-react";
import { useI18n } from "@/i18n";

export default function VoiceSettingsAccordions() {
  const { t } = useI18n();
  return (
    <Accordion type="multiple" className="w-full">
      <Section title="Speech Settings" icon={<Mic className="h-4 w-4" />}>
        <div className="grid gap-3 sm:grid-cols-2">
          <LabeledInput label="Voice" placeholder="Cimo" />
          <LabeledInput label="Stability" placeholder="0.5" />
        </div>
      </Section>

      <Section title="Realtime Transcription Settings" icon={<FileText className="h-4 w-4" />}>
        <div className="grid gap-3 sm:grid-cols-2">
          <LabeledInput label="Provider" placeholder="Whisper / Deepgram / ..." />
          <LabeledInput label="Tier" placeholder="Standard" />
        </div>
      </Section>

      <Section title="Call Settings" icon={<Phone className="h-4 w-4" />}>
        <div className="grid gap-3 sm:grid-cols-2">
          <LabeledInput label="Call Greeting" placeholder="Hello!" />
          <LabeledInput label="Silence Timeout (sec)" placeholder="20" />
        </div>
      </Section>

      <Section title="Post-Call Analysis" icon={<Beaker className="h-4 w-4" />}>
        <div className="grid gap-3 sm:grid-cols-2">
          <LabeledInput label="Summary Style" placeholder="Bullet points" />
          <LabeledInput label="Store Transcript" placeholder="true/false" />
        </div>
      </Section>

      <Section title="Security & Fallback Settings" icon={<Shield className="h-4 w-4" />}>
        <div className="flex items-center justify-between rounded-md border border-border p-3">
          <div className="text-sm">Enable content filter</div>
          <Switch />
        </div>
      </Section>

      <Section title="Webhook Settings" icon={<Webhook className="h-4 w-4" />}>
        <div className="flex items-center gap-3">
          <LabeledInput label={t("agent.page.webhook_url")} placeholder="https://example.com/webhook" />
          <Button variant="outline" size="sm">Verify</Button>
        </div>
      </Section>
    </Accordion>
  );
}
