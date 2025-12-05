"use client";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ListChecks, Brackets, Bot } from "lucide-react";
import { useI18n } from "@/i18n";
import { useCreateAgent } from "@/hooks/useAgents";
import { useWorkspace } from "@/providers/WorkspaceProvider";
import { useRouter } from "next/navigation";

type AgentKind = "flow" | "single" | "multi";

export function CreateChatAgentModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const [type, setType] = useState<AgentKind>("multi");
  const { activeWorkspace } = useWorkspace();

  const create = useCreateAgent((agent) => {
    onOpenChange(false);
    router.push(`/agents/${agent.id}`);
  });

  const Radio = ({ checked }: { checked: boolean }) => (
    <span className={`grid h-5 w-5 place-items-center rounded-full border-2 transition-colors ${checked ? "border-[color:var(--brand)]" : "border-border"}`}>
      <span className={`h-2.5 w-2.5 rounded-full transition-colors ${checked ? "bg-[color:var(--brand)]" : "bg-transparent"}`} />
    </span>
  );

  const OptionCard = ({
    checked,
    icon,
    title,
    desc,
    onClick,
  }: {
    checked: boolean;
    icon: React.ReactNode;
    title: string;
    desc: string;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className={["relative panel cursor-pointer transition-all", "flex items-center justify-between p-4", "hover:border-[color:var(--brand)]/40", checked ? "ring-2 ring-brand border-transparent" : ""].join(" ")}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-md border transition-colors">{icon}</span>
        <div className="text-left">
          <div className="text-sm font-medium">{title}</div>
          <div className="text-xs text-muted-foreground">{desc}</div>
        </div>
      </div>
      <Radio checked={checked} />
    </button>
  );

  const createAgent = () => {
    const prompt_type = type === "flow" ? "flow" : type === "single" ? "single_prompt" : "multi_prompt";
    const name = `Agent ${new Date().toISOString().slice(0, 16).replace("T", " ")}`;
    create.mutate({
      name,
      type: "text",
      prompt_type,
      is_active: false,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[40vw] max-w-[1500px]! rounded-xl bg-card" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">{t("agents.modal.title")}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-sm font-semibold">{t("agents.modal.type")}</p>

          <div className="grid grid-cols-2 gap-4">
            <OptionCard
              checked={type === "flow"}
              onClick={() => setType("flow")}
              icon={<ListChecks className="h-4 w-4" />}
              title={t("agents.type.flow")}
              desc={t("agents.type.flow.desc")}
            />
            <OptionCard
              checked={type === "single"}
              onClick={() => setType("single")}
              icon={<Brackets className="h-4 w-4" />}
              title={t("agents.type.single")}
              desc={t("agents.type.single.desc")}
            />
            <OptionCard
              checked={type === "multi"}
              onClick={() => setType("multi")}
              icon={<Bot className="h-4 w-4" />}
              title={t("agents.type.multi")}
              desc={t("agents.type.multi.desc")}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {t("agents.cancel")}
            </Button>
            <Button
              disabled={create.isPending || !activeWorkspace?.slug}
              className="bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90 disabled:opacity-60"
              onClick={createAgent}
            >
              {create.isPending ? "…" : t("agents.create")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
