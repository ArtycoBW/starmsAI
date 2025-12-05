/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useMemo, useState } from "react";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { Button } from "@/components/ui/button";
import { Check, CheckCircle2, Pencil, Trash2, X } from "lucide-react";

import { KBLeftPanel } from "@/components/knowledge-base/KBLeftPanel";
import { KBDocRow } from "@/components/knowledge-base/KBDocRow";
import { DeleteConfirmDialog } from "@/components/knowledge-base/DeleteConfirmDialog";
import { KnowledgeBaseModal } from "@/components/knowledge-base/AddKnowledgeBaseModal";
import { AddDocumentMenu } from "@/components/knowledge-base/AddDocumentMenu";
import { AddWebPagesModal } from "@/components/knowledge-base/AddWebPagesModal";
import { AddTextModal } from "@/components/knowledge-base/AddTextModal";

import { useWorkspace } from "@/providers/WorkspaceProvider";

import {
  useKnowledgeBases,
  useKnowledgeBase as useKB,
  useCreateKnowledgeBase,
  usePatchKnowledgeBase,
  useDeleteKnowledgeBase,
} from "@/hooks/useKnowledgeBase";

import {
  useCreateKnowledgeDocument,
  usePatchKnowledgeDocument,
  useDeleteKnowledgeDocument,
  type KnowledgeDocument,
} from "@/hooks/useKnowledgeDocuments";

import { TransText, useI18n } from "@/i18n";

export default function KnowledgeBasePage() {
  const { t } = useI18n();
  const { activeWorkspace } = useWorkspace();

  const { data: bases = [], isLoading: isKBsLoading } = useKnowledgeBases();
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!activeId && bases.length) setActiveId(bases[0].id);
  }, [bases, activeId]);

  const { data: active } = useKB(activeId);

  const [isEdit, setIsEdit] = useState(false);
  const [kbModalOpen, setKbModalOpen] = useState(false);
  const [kbModalMode, setKbModalMode] = useState<"add" | "edit">("add");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [addWebOpen, setAddWebOpen] = useState(false);
  const [addTextOpen, setAddTextOpen] = useState(false);

  const createKB = useCreateKnowledgeBase();
  const patchKB = usePatchKnowledgeBase();
  const deleteKB = useDeleteKnowledgeBase(() => {
    setConfirmOpen(false);
    setIsEdit(false);
    setActiveId("");
  });

  const createDoc = useCreateKnowledgeDocument();
  const patchDoc = usePatchKnowledgeDocument();
  const deleteDoc = useDeleteKnowledgeDocument();

  const hasActive = Boolean(activeId && active);

  const onAddKB = () => {
    setKbModalMode("add");
    setKbModalOpen(true);
  };

  const onEditKB = () => {
    setKbModalMode("edit");
    setKbModalOpen(true);
  };

  const onSubmitKB = async (kbFromModal: { id: string; name: string }) => {
    if (kbModalMode === "add") {
      if (!activeWorkspace?.id) return;
      const created = await createKB.mutateAsync({
        workspace: activeWorkspace.id,
        name: kbFromModal.name.trim(),
        description: "",
        status: "draft",
      });
      setActiveId(created.id);
    } else {
      if (!active?.id) return;
      await patchKB.mutateAsync({ id: active.id, payload: { name: kbFromModal.name.trim() } });
    }
  };

  const confirmDelete = async () => {
    if (!active?.id) return;
    await deleteKB.mutateAsync(active.id);
  };

  const onAddWeb = () => setAddWebOpen(true);
  const onAddText = () => setAddTextOpen(true);

  const onAddFiles = async (files: FileList | null) => {
    if (!files || !files.length || !hasActive) return;
    const list = Array.from(files);
    for (const f of list) {
      await createDoc.mutateAsync({
        knowledge_base: activeId,
        source_type: "file",
        title: f.name,
        file: f,
      });
    }
  };

  const onAddWebSubmit = async (url: string) => {
    if (!hasActive) return;
    await createDoc.mutateAsync({
      knowledge_base: activeId,
      source_type: "url",
      title: url,
      original_url: url,
    });
  };

  const onAddTextSubmit = async (title: string, content: string) => {
    if (!hasActive) return;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const file = new File([blob], title || "text.txt", { type: "text/plain" });
    await createDoc.mutateAsync({
      knowledge_base: activeId,
      source_type: "file",
      title: file.name,
      file,
    });
  };

  const renameDoc = async (docId: string, next: string) => {
    await patchDoc.mutateAsync({ id: docId, payload: { title: next } });
  };

  const removeDoc = async (docId: string) => {
    if (!activeId) return;
    await deleteDoc.mutateAsync({ id: docId, baseId: activeId });
  };

  const downloadDoc = (doc: KnowledgeDocument) => {
    const link = doc.file_url || doc.original_url;
    if (!link) return;
    const a = document.createElement("a");
    a.href = link;
    a.target = "_blank";
    a.rel = "noreferrer";
    a.click();
  };

  const headerStatus = useMemo(() => {
    const statusKey =
      active?.status === "draft" ? "knowledge.status.draft" : "knowledge.status.in_progress";
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--brand)]">
        <CheckCircle2 className="h-3 w-3" />
        <TransText k={statusKey} />
      </span>
    );
  }, [active]);

  const docs: KnowledgeDocument[] = (active?.documents ?? []) as KnowledgeDocument[];

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex h-screen w-full bg-background">
        <KBLeftPanel
          items={bases}
          activeId={activeId}
          onSelect={setActiveId}
          onOpenAdd={onAddKB}
        />

        <main className="flex-1 overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div>
              <h1 className="text-base font-semibold">
                {isKBsLoading ? "Loading…" : active?.name ?? "—"}
              </h1>
              {active && (
                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                  <span>
                    ID: {active.id.slice(0, 4)}…{active.id.slice(-3)}
                  </span>
                  <span className="h-3 w-px bg-border" />
                  {headerStatus}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <AddDocumentMenu
                onAddWeb={onAddWeb}
                onAddFiles={onAddFiles}
                onAddText={onAddText}
              />

              {!isEdit ? (
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={onEditKB}
                  disabled={!hasActive}
                >
                  <Pencil className="h-4 w-4" />
                  <TransText k="knowledge.actions.edit" />
                </Button>
              ) : (
                <>
                  <Button
                    size="sm"
                    className="gap-2 bg-[var(--brand)] text-[var(--brand-foreground)] hover:opacity-90"
                    onClick={() => setIsEdit(false)}
                  >
                    <Check className="h-4 w-4" />
                    <TransText k="knowledge.actions.save" />
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2" onClick={() => setIsEdit(false)}>
                    <X className="h-4 w-4" />
                    <TransText k="knowledge.actions.cancel" />
                  </Button>
                </>
              )}

              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => setConfirmOpen(true)}
                disabled={!hasActive}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="h-[calc(100vh-49px)] overflow-auto p-5">
            <ul className="space-y-3">
              {docs.map((d) => (
                <KBDocRow
                  key={d.id}
                  doc={d}
                  editable={isEdit}
                  onRename={renameDoc}
                  onRemove={removeDoc}
                  onDownload={(doc) => downloadDoc(doc as KnowledgeDocument)}
                />
              ))}
              {!docs.length && (
                <div className="text-sm text-muted-foreground">
                  <TransText k="knowledge.doc.no_documents" />
                </div>
              )}
            </ul>
          </div>
        </main>
      </div>

      <KnowledgeBaseModal
        open={kbModalOpen}
        onOpenChange={setKbModalOpen}
        mode={kbModalMode}
        initial={
          kbModalMode === "edit" && active
            ? ({ id: active.id, name: active.name, status: "in-progress", docs: [] } as any)
            : undefined
        }
        onSubmit={onSubmitKB as any}
        existingDocs={docs}
        onRemoveExistingDoc={(id) => removeDoc(id)}
      />

      <DeleteConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        onConfirm={confirmDelete}
        title={t("knowledge.actions.confirm_delete_title")}
        description={t("knowledge.actions.confirm_delete_desc")}
      />

      <AddWebPagesModal
        open={addWebOpen}
        onOpenChange={setAddWebOpen}
        onAdd={onAddWebSubmit}
      />

      <AddTextModal
        open={addTextOpen}
        onOpenChange={setAddTextOpen}
        onAdd={onAddTextSubmit}
      />
    </div>
  );
}
