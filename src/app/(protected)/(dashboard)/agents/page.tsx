/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { CreateChatAgentModal } from "@/components/agents/CreateChatAgentModal";
import CreateVoiceAgentModal from "@/components/agents/CreateVoiceAgentModal";
import { ImportAgentModal } from "@/components/agents/ImportAgentModal";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Agent, useAgents, useCreateAgent, useDeleteAgent } from "@/hooks/useAgents";
import { TransText, useI18n } from "@/i18n";
import {
  ChevronDown,
  MessageSquare,
  Mic,
  MoreHorizontal,
  Copy as CopyIcon,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

export default function AgentsPage() {
  const router = useRouter();
  const { t } = useI18n();

  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { data, isLoading, isError } = useAgents(
    useMemo(() => ({ search: search.trim() || undefined }), [search])
  );

  const rows: Agent[] = data ?? [];

  const openAgent = (id: string) => router.push(`/agents/${id}`);

  const createAgent = useCreateAgent();
  const deleteAgent = useDeleteAgent();

  const handleDuplicate = (a: Agent) => {
    const name = `${a.name} (Copy)`;
    createAgent.mutate({
      name,
      type: a.type,
      is_active: false,
      prompt_type: a.prompt_type,
      config_json: a.config_json,
      llm_provider: a.llm_provider,
      llm_model: a.llm_model,
      temperature: a.temperature,
      system_prompt: a.system_prompt,
      business_name: a.business_name,
      business_type: a.business_type,
      business_description: a.business_description,
      business_info: a.business_info,
      tools: a.tools as any,
      elevenlabs_voice_id: a.elevenlabs_voice_id,
      elevenlabs_model_id: a.elevenlabs_model_id,
      primary_language: a.primary_language,
      supported_languages: a.supported_languages as any,
      twilio_phone_number: a.twilio_phone_number,
    });
  };

  const handleDelete = (id: string) => {
    deleteAgent.mutate(id);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex h-screen w-full bg-background">
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between px-6 py-3 border-b border-border">
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-semibold">
                <TransText k="agents.all_agents" />
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="text-sm border-border hover:bg-accent"
                onClick={() => setIsImportModalOpen(true)}
              >
                <TransText k="agents.import" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="text-sm flex items-center gap-1 bg-[var(--brand)] text-[var(--brand-foreground)] hover:opacity-90">
                    <TransText k="agents.create_agent" />
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem
                    className="flex items-center gap-2 cursor-pointer"
                    onSelect={(e) => {
                      e.preventDefault();
                      setIsVoiceModalOpen(true);
                    }}
                  >
                    <Mic className="w-4 h-4 text-[var(--brand)]" />
                    <TransText k="agents.voice_agent" />
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="flex items-center gap-2 cursor-pointer"
                    onSelect={(e) => {
                      e.preventDefault();
                      setIsChatModalOpen(true);
                    }}
                  >
                    <MessageSquare className="w-4 h-4 text-[var(--brand)]" />
                    <TransText k="agents.chat_agent" />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="border border-border rounded-lg overflow-hidden shadow-sm bg-card">
              <table className="w-full text-sm">
                <thead className="bg-muted border-b border-border text-muted-foreground">
                  <tr>
                    <th className="text-left py-3 px-4 font-medium">{t("agents.table.name")}</th>
                    <th className="text-left py-3 px-4 font-medium">{t("agents.table.type")}</th>
                    <th className="text-left py-3 px-4 font-medium">{t("agents.table.voice")}</th>
                    <th className="text-left py-3 px-4 font-medium">{t("agents.table.phone")}</th>
                    <th className="text-left py-3 px-4 font-medium">{t("agents.table.edited_by")}</th>
                    <th className="w-10 py-3 px-2" />
                  </tr>
                </thead>
                <tbody>
                  {isLoading && (
                    <tr>
                      <td colSpan={6} className="py-8 px-4 text-center text-muted-foreground">…</td>
                    </tr>
                  )}
                  {isError && (
                    <tr>
                      <td colSpan={6} className="py-8 px-4 text-center text-red-500">Error</td>
                    </tr>
                  )}

                  {!isLoading && !isError && rows.map((a) => (
                    <tr
                      key={a.id}
                      tabIndex={0}
                      onClick={() => openAgent(a.id)}
                      onKeyDown={(e) => e.key === "Enter" && openAgent(a.id)}
                      className="cursor-pointer hover:bg-accent transition-colors"
                    >
                      <td className="py-3 px-4 font-medium">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-[var(--brand)]" />
                          {a.name}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {a.prompt_type?.replaceAll("_", " ") || a.type}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {a.elevenlabs_voice_id ? "11labs" : "—"}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {a.twilio_phone_number || "—"}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {a.updated_at ? new Date(a.updated_at).toLocaleString() : "—"}
                      </td>
                      <td
                        className="py-3 px-2 text-right"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                      >
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem
                              className="flex items-center gap-2 cursor-pointer"
                              onSelect={(e) => {
                                e.preventDefault();
                                handleDuplicate(a);
                              }}
                              disabled={createAgent.isPending}
                            >
                              <CopyIcon className="h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />

                            <DropdownMenuItem
                              className="flex items-center gap-2 cursor-pointer text-red-600 focus:text-red-600 font-medium"
                              onSelect={(e) => {
                                e.preventDefault();
                                handleDelete(a.id);
                              }}
                              disabled={deleteAgent.isPending}
                            >
                              <Trash2 className="h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}

                  {!isLoading && !isError && rows.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-muted-foreground">
                        {t("billing.history.empty")}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <CreateVoiceAgentModal open={isVoiceModalOpen} onOpenChange={setIsVoiceModalOpen} />
        <CreateChatAgentModal open={isChatModalOpen} onOpenChange={setIsChatModalOpen} />
        <ImportAgentModal open={isImportModalOpen} onOpenChange={setIsImportModalOpen} />
      </div>
    </div>
  );
}
