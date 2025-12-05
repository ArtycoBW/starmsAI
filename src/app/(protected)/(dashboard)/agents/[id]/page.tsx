"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { TransText, useI18n } from "@/i18n";
import { ChevronLeft, MoreHorizontal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAgentById, useUpdateAgentPatch, Agent } from "@/hooks/useAgents";

import VoiceTopToolbar from "@/components/agents/voice/TopToolbar";
import VoiceCustomTopToolbar from "@/components/agents/voice/CustomTopToolbar";
import SinglePromptEditor from "@/components/agents/voice/SinglePromptEditor";
import MultiPromptEditor from "@/components/agents/voice/MultiPromptEditor";
import FlowEditor from "@/components/agents/voice/FlowEditor";
import CustomLlmEditor from "@/components/agents/voice/CustomLlmEditor";
import VoiceSettingsAccordions from "@/components/agents/voice/VoiceSettingsAccordions";
import TestAudioPanel from "@/components/agents/voice/TestAudioPanel";

type VoicePromptType = "single_prompt" | "multi_prompt" | "flow" | "custom_llm";

const normalizePromptType = (v?: string | null): VoicePromptType => {
  if (v === "conversation_flow") return "flow";
  if (v === "single_prompt" || v === "multi_prompt" || v === "flow" || v === "custom_llm") return v;
  return "single_prompt";
};

const isVoice = (a?: Agent | null) => (a?.type ?? "").toLowerCase() === "voice";

export default function AgentDetailPage() {
  const { t } = useI18n();
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const agentQ = useAgentById(id);
  const update = useUpdateAgentPatch();

  const pt: VoicePromptType = normalizePromptType(agentQ.data?.prompt_type);
  const [tab, setTab] = useState<"create" | "simulation">("create");

  const [model, setModel] = useState("gpt4o");
  const [language, setLanguage] = useState("en");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [customUrl, setCustomUrl] = useState("");

  useEffect(() => {
    const a = agentQ.data;
    if (!a) return;
    setModel(a.llm_model || "gpt4o");
    setLanguage(a.primary_language || "en");
    setSystemPrompt(a.system_prompt || "");
    if (a.config_json) {
      try {
        const parsed = JSON.parse(a.config_json);
        if (parsed?.custom_llm_url) setCustomUrl(String(parsed.custom_llm_url));
      } catch {}
    }
  }, [agentQ.data]);

  const saving = update.isPending;
  const canSave = useMemo(() => !!id && !!agentQ.data && isVoice(agentQ.data), [id, agentQ.data]);

  const onSave = () => {
    if (!canSave) return;
    if (pt === "custom_llm") {
      const config_json = JSON.stringify({ custom_llm_url: customUrl });
      update.mutate({ id, payload: { primary_language: language, config_json } });
      return;
    }
    update.mutate({ id, payload: { llm_model: model, primary_language: language, system_prompt: systemPrompt } });
  };

  const onPublish = () => {
    if (!id) return;
    update.mutate({ id, payload: { is_active: true } });
    toast.success(t("agent.page.publish"));
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-2">
        <button onClick={() => router.back()} className="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-accent">
          <ChevronLeft className="h-4 w-4 text-muted-foreground" />
        </button>

        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="truncate text-sm font-medium">
            {agentQ.data?.name ?? <TransText k="agent.page.header.single" />}
          </div>

          <div className="hidden items-center gap-3 text-xs text-muted-foreground sm:flex">
            <span>{t("agent.page.meta.agent_id")}: {String(id).slice(0,2)}…{String(id).slice(-3)}</span>
            <span className="h-3 w-px bg-border" />
            <span>{t("agent.page.meta.llm")}: {agentQ.data?.llm_provider || "LLM"}</span>
            <span className="h-3 w-px bg-border" />
            <span>{t("agent.page.meta.price_per_msg")}</span>
            <span className="h-3 w-px bg-border" />
            <span>{t("agent.page.meta.tokens_range")}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-md bg-muted p-0.5">
            <button onClick={() => setTab("create")} className={`px-3 py-1.5 text-xs font-medium rounded-[6px] ${tab === "create" ? "bg-card shadow-sm" : "text-muted-foreground"}`}>
              <TransText k="agent.page.create" />
            </button>
            <button onClick={() => setTab("simulation")} className={`px-3 py-1.5 text-xs font-medium rounded-[6px] ${tab === "simulation" ? "bg-card shadow-sm" : "text-muted-foreground"}`}>
              <TransText k="agent.page.simulation" />
            </button>
          </div>

          <Button variant="outline" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
          <Button onClick={onSave} disabled={!canSave || saving} className="h-8 px-3 bg-foreground text-background hover:opacity-90 disabled:opacity-60">
            {saving ? "…" : "Save"}
          </Button>
          <Button onClick={onPublish} className="h-8 px-3 bg-[var(--brand)] text-[var(--brand-foreground)] hover:opacity-90">
            <TransText k="agent.page.publish" />
          </Button>
        </div>
      </div>

      <div className="grid h-[calc(100vh-44px)] grid-cols-1 gap-4 overflow-hidden p-4 lg:grid-cols-3 xl:grid-cols-[1.3fr_1fr_1fr]">
        <Card className="flex min-h-0 flex-col overflow-hidden">
          {pt !== "custom_llm" ? (
            <VoiceTopToolbar model={model} setModel={setModel} language={language} setLanguage={setLanguage} />
          ) : (
            <VoiceCustomTopToolbar language={language} setLanguage={setLanguage} />
          )}
          <div className="flex-1 overflow-auto px-3 pb-4 pt-3">
            {pt === "single_prompt" && (
              <SinglePromptEditor systemPrompt={systemPrompt} setSystemPrompt={setSystemPrompt} />
            )}
            {pt === "multi_prompt" && (
              <MultiPromptEditor systemPrompt={systemPrompt} setSystemPrompt={setSystemPrompt} />
            )}
            {pt === "flow" && <FlowEditor />}
            {pt === "custom_llm" && (
              <CustomLlmEditor customUrl={customUrl} setCustomUrl={setCustomUrl} />
            )}
          </div>
        </Card>

        <Card className="min-h-0 overflow-hidden text-muted-foreground">
          <VoiceSettingsAccordions />
        </Card>

        <TestAudioPanel />
      </div>
    </div>
  );
}
