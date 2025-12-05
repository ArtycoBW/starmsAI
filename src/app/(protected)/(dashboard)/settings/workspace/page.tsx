"use client";

import { useUpdateWorkspace, useDeleteWorkspace } from "@/hooks/useWorkspaces";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useWorkspace } from "@/providers/WorkspaceProvider";
import { useRouter } from "next/navigation";
import { TransText, useI18n } from "@/i18n";

export default function WorkspaceSettingsPage() {
  const { t } = useI18n();
  const { activeWorkspace, setActiveWorkspace } = useWorkspace();
  const updateWorkspace = useUpdateWorkspace();
  const router = useRouter();

  const deleteWorkspace = useDeleteWorkspace(() => {
    setActiveWorkspace(null);
    router.push("/agents");
  });

  const [name, setName] = useState("");

  useEffect(() => {
    if (activeWorkspace) setName(activeWorkspace.name);
  }, [activeWorkspace]);

  if (!activeWorkspace)
    return <div className="panel m-6 p-6 text-muted-foreground"><TransText k="ws.common.no_workspace" /></div>;

  const handleSave = () => {
    if (!name.trim()) return toast.error(t("ws.general.toast.name_required"));
    updateWorkspace.mutate(
      { slug: activeWorkspace.slug, payload: { name } },
      { onSuccess: () => toast.success(t("ws.general.toast.updated")) }
    );
  };

  const handleDelete = () => {
    if (confirm(t("ws.general.confirm.delete"))) {
      deleteWorkspace.mutate(activeWorkspace.slug);
    }
  };

  return (
    <div className="w-full space-y-5">
      <h1 className="text-xl font-semibold"><TransText k="ws.general.title" /></h1>

      <div className="space-y-5">
        <Label htmlFor="workspace-name"><TransText k="ws.general.name_label" /></Label>
        <Input
          id="workspace-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("ws.general.name_placeholder")}
          className="h-[5vh]"
        />
      </div>

      <div className="text-sm text-muted-foreground">
        <p>
          <span className="font-medium text-foreground"><TransText k="ws.general.id_label" /></span>: {activeWorkspace.slug}
        </p>
      </div>

      <div className="flex items-center justify-between pt-0">
        <Button
          variant="destructive"
          onClick={handleDelete}
          disabled={deleteWorkspace.isPending}
        >
          {deleteWorkspace.isPending ? t("ws.general.btn.deleting") : t("ws.general.btn.delete")}
        </Button>

        <Button
          onClick={handleSave}
          disabled={updateWorkspace.isPending}
          className="bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90"
        >
          {updateWorkspace.isPending ? t("ws.general.btn.saving") : t("ws.general.btn.save")}
        </Button>
      </div>
    </div>
  );
}
