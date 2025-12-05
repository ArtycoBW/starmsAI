/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import AgentTypeCard from "./AgentTypeCard";
import TemplateCard from "./TemplateCard";
import { MessageSquare, SquareCode, GitBranch, Link2 } from "lucide-react";
import { useWorkspace } from "@/providers/WorkspaceProvider";
import { useCreateAgent } from "@/hooks/useAgents";
import { useI18n } from "@/i18n";
import { useRouter } from "next/navigation";

type VoicePromptType = "flow" | "single_prompt" | "multi_prompt" | "custom_llm";

type Props = {
  trigger?: React.ReactNode;
  onCreated?: (agent: any) => void;
  open?: boolean;
  onOpenChange?: (v: boolean) => void;
};

export default function CreateVoiceAgentModal({ trigger, onCreated, open: openProp, onOpenChange }: Props) {
  const { t } = useI18n();
  const router = useRouter();
  const [openInternal, setOpenInternal] = useState(false);
  const open = openProp ?? openInternal;
  const setOpen = onOpenChange ?? setOpenInternal;

  const [type, setType] = useState<VoicePromptType>("single_prompt");
  const [template, setTemplate] = useState<string>("blank");

  const { activeWorkspace } = useWorkspace();
  const create = useCreateAgent((a) => {
    setOpen(false);
    onCreated?.(a);
    router.push(`/agents/${a.id}`);
  });

  const TYPES = useMemo(
    () => [
      { key: "flow" as VoicePromptType, title: t("agents.type.flow"), description: t("agents.type.flow.desc"), icon: <GitBranch className="h-4 w-4" /> },
      { key: "single_prompt" as VoicePromptType, title: t("agents.type.single"), description: t("agents.type.single.desc"), icon: <SquareCode className="h-4 w-4" /> },
      { key: "multi_prompt" as VoicePromptType, title: t("agents.type.multi"), description: t("agents.type.multi.desc"), icon: <MessageSquare className="h-4 w-4" /> },
      { key: "custom_llm" as VoicePromptType, title: t("agents.type.custom"), description: t("agents.type.custom.desc"), icon: <Link2 className="h-4 w-4" /> },
    ],
    [t]
  );

  const TEMPLATES: Record<VoicePromptType, Array<{ slug: string; title: string; subtitle: string; chips: string[] }>> = useMemo(
    () => ({
      flow: [
        { slug: "blank", title: t("agents.templates.blank"), subtitle: "", chips: [] },
        { slug: "patient_screening", title: t("agents.templates.patient_screening"), subtitle: t("agents.templates.patient_screening.sub"), chips: [t("agents.templates.greetings"), t("agents.templates.screening")] as any },
        { slug: "real_estate_lead", title: t("agents.templates.real_estate_lead"), subtitle: t("agents.templates.real_estate_lead.sub"), chips: [t("agents.templates.greetings"), t("agents.templates.schedule")] as any },
        { slug: "receptionist_med", title: t("agents.templates.receptionist_med"), subtitle: t("agents.templates.receptionist_med.sub"), chips: [t("agents.templates.greetings"), t("agents.templates.schedule")] as any },
        { slug: "delivery_support", title: t("agents.templates.delivery_support"), subtitle: t("agents.templates.delivery_support.sub"), chips: [t("agents.templates.greetings"), t("agents.templates.refund")] as any },
        { slug: "retail_receptionist", title: t("agents.templates.retail_receptionist"), subtitle: t("agents.templates.retail_receptionist.sub"), chips: [t("agents.templates.greetings"), t("agents.templates.order")] as any },
        { slug: "education_setter", title: t("agents.templates.education_setter"), subtitle: t("agents.templates.education_setter.sub"), chips: [t("agents.templates.greetings"), t("agents.templates.questions")] as any },
      ],
      single_prompt: [
        { slug: "blank", title: t("agents.templates.blank"), subtitle: "", chips: [] },
        { slug: "notification", title: t("agents.templates.notification"), subtitle: t("agents.templates.notification.sub"), chips: [] },
        { slug: "healthcare_checkin", title: t("agents.templates.healthcare_checkin"), subtitle: t("agents.templates.healthcare_checkin.sub"), chips: [] },
      ],
      multi_prompt: [
        { slug: "blank", title: t("agents.templates.blank"), subtitle: "", chips: [] },
        { slug: "dentist_reschedule", title: t("agents.templates.dentist_reschedule"), subtitle: t("agents.templates.dentist_reschedule.sub"), chips: [t("agents.templates.intro"), t("agents.templates.reschedule")] as any },
        { slug: "lead_qualification", title: t("agents.templates.lead_qualification"), subtitle: t("agents.templates.lead_qualification.sub"), chips: [t("agents.templates.ask_questions"), t("agents.templates.schedule_viewing")] as any },
      ],
      custom_llm: [{ slug: "blank", title: t("agents.templates.blank"), subtitle: "", chips: [] }],
    }),
    [t]
  );

  const templates = useMemo(() => TEMPLATES[type], [TEMPLATES, type]);
  const canCreate = !!type && !!template && !create.isPending && !!activeWorkspace?.slug;

  const handleCreate = () => {
    const name = `Voice Agent ${new Date().toISOString().slice(0, 16).replace("T", " ")}`;
    create.mutate({
      name,
      type: "voice",
      prompt_type: type,
      is_active: false,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[1020px] h-[90%] overflow-auto">
        <DialogHeader>
          <DialogTitle>{t("agents.modal.title")}</DialogTitle>
          <DialogDescription>{t("agents.modal.desc")}</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {TYPES.map((itm) => (
            <AgentTypeCard
              key={itm.key}
              icon={itm.icon}
              title={itm.title}
              description={itm.description}
              active={type === itm.key}
              onClick={() => {
                setType(itm.key)
                setTemplate("blank")
              }}
            />
          ))}
        </div>

        <div className="mt-5">
          <div className="mb-3 text-sm font-medium">{t("agents.modal.select_template")}</div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((tpl) => (
              <TemplateCard
                key={tpl.slug}
                title={tpl.title}
                subtitle={tpl.subtitle}
                chips={tpl.chips}
                active={template === tpl.slug}
                onClick={() => setTemplate(tpl.slug)}
                isBlank={tpl.slug === "blank"}
              />
            ))}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>{t("agents.cancel")}</Button>
          <Button disabled={!canCreate} onClick={handleCreate} className="min-w-24 bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90">
            {create.isPending ? "…" : t("agents.create")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
