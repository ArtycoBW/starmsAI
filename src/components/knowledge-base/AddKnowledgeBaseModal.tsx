"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FileText, Link as LinkIcon, Plus, UploadCloud } from "lucide-react";
import type { KB, Doc } from "./types";
import { KBDocRow } from "./KBDocRow";
import type { KnowledgeDocument } from "@/hooks/useKnowledgeDocuments";
import { TransText, useI18n } from "@/i18n";

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  mode: "add" | "edit";
  initial?: KB;
  onSubmit: (kb: KB) => void;

  existingDocs?: KnowledgeDocument[];
  onRemoveExistingDoc?: (id: string) => void;
};

export function KnowledgeBaseModal({
  open,
  onOpenChange,
  mode,
  initial,
  onSubmit,
  existingDocs = [],
  onRemoveExistingDoc,
}: Props) {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [docs, setDocs] = useState<Doc[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [urlOpen, setUrlOpen] = useState(false);
  const [urlValue, setUrlValue] = useState("");

  const [textOpen, setTextOpen] = useState(false);
  const [textName, setTextName] = useState("");
  const [textContent, setTextContent] = useState("");

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && initial) {
      setName(initial.name);
      setDocs([]);
    } else {
      setName("");
      setDocs([]);
    }
    setUrlOpen(false);
    setTextOpen(false);
    setUrlValue("");
    setTextName("");
    setTextContent("");
  }, [open, mode, initial]);

  const canSave = useMemo(() => name.trim().length > 0, [name]);

  const addFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const items: Doc[] = Array.from(files).map((f) => ({
      id: crypto.randomUUID(),
      kind: "file",
      title: f.name,
      size: f.size,
    }));
    setDocs((prev) => [...items, ...prev]);
  };

  const addUrl = () => {
    const v = urlValue.trim();
    if (!v) return;
    setDocs((prev) => [{ id: crypto.randomUUID(), kind: "url", title: v, url: v }, ...prev]);
    setUrlValue("");
    setUrlOpen(false);
  };

  const addText = () => {
    const title = textName.trim() || "text.txt";
    const content = textContent;
    setDocs((prev) => [
      { id: crypto.randomUUID(), kind: "text", title, content, size: new Blob([content]).size },
      ...prev,
    ]);
    setTextName("");
    setTextContent("");
    setTextOpen(false);
  };

  const removeDoc = (id: string) => setDocs((prev) => prev.filter((d) => d.id !== id));
  const renameDoc = (id: string, next: string) =>
    setDocs((prev) => prev.map((d) => (d.id === id ? { ...d, title: next } : d)));

  const handleSubmit = () => {
    if (!canSave) return;
    const kb: KB =
      mode === "edit" && initial
        ? { ...initial, name: name.trim(), docs }
        : { id: `know_${crypto.randomUUID().slice(0, 3)}`, name: name.trim(), status: "in-progress", docs };
    onSubmit(kb);
    onOpenChange(false);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-3xl! rounded-xl">
          <DialogHeader>
            <DialogTitle>
              {mode === "edit" ? <TransText k="knowledge.modal.edit_title" /> : <TransText k="knowledge.modal.add_title" />}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-2">
              <div className="text-sm font-medium"><TransText k="knowledge.modal.name_label" /></div>
              <Input placeholder={t("knowledge.input.enter")} value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium"><TransText k="knowledge.modal.docs_label" /></div>

              <div className="space-y-2">
                {docs.map((d) => (
                  <KBDocRow key={d.id} doc={d} editable onRename={renameDoc} onRemove={removeDoc} />
                ))}
                {!docs.length && <p className="text-xs text-muted-foreground"><TransText k="knowledge.modal.no_docs" /></p>}
              </div>

              <div className="pt-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <Plus className="h-4 w-4" />
                      <TransText k="knowledge.add" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" sideOffset={8} className="w-80 p-2">
                    <DropdownMenuItem className="items-start gap-3 p-3" onClick={() => setUrlOpen(true)}>
                      <div className="grid h-9 w-9 place-items-center rounded-full border bg-background">
                        <LinkIcon className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="text-sm font-medium"><TransText k="knowledge.add_web" /></div>
                        <div className="text-xs text-muted-foreground"><TransText k="knowledge.add_web_hint" /></div>
                      </div>
                    </DropdownMenuItem>

                    <DropdownMenuItem className="items-start gap-3 p-3" onClick={() => fileInputRef.current?.click()}>
                      <div className="grid h-9 w-9 place-items-center rounded-full border bg-background">
                        <UploadCloud className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="text-sm font-medium"><TransText k="knowledge.add_files" /></div>
                        <div className="text-xs text-muted-foreground"><TransText k="knowledge.file_size_hint" /></div>
                      </div>
                    </DropdownMenuItem>

                    <DropdownMenuItem className="items-start gap-3 p-3" onClick={() => setTextOpen(true)}>
                      <div className="grid h-9 w-9 place-items-center rounded-full border bg-background">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="text-sm font-medium"><TransText k="knowledge.add_text" /></div>
                        <div className="text-xs text-muted-foreground"><TransText k="knowledge.add_text_hint" /></div>
                      </div>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <input ref={fileInputRef} type="file" multiple hidden onChange={(e) => addFiles(e.target.files)} />
              </div>
            </div>

            {mode === "edit" && existingDocs.length > 0 && (
              <div className="space-y-2">
                <div className="text-sm font-medium"><TransText k="knowledge.modal.existing_docs" /></div>
                <div className="space-y-2">
                  {existingDocs.map((d) => (
                    <KBDocRow
                      key={d.id}
                      doc={d}
                      editable
                      allowRename={false}
                      onRemove={(id) => onRemoveExistingDoc?.(id)}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                <TransText k="knowledge.actions.cancel" />
              </Button>
              <Button onClick={handleSubmit} disabled={!canSave}>
                <TransText k="knowledge.actions.save" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={urlOpen} onOpenChange={setUrlOpen}>
        <DialogContent className="max-w-lg rounded-xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle><TransText k="knowledge.dialog.add_web_title" /></DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input placeholder={t("knowledge.input.enter_url")} value={urlValue} onChange={(e) => setUrlValue(e.target.value)} />
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setUrlOpen(false)}><TransText k="knowledge.actions.cancel" /></Button>
              <Button onClick={addUrl} disabled={!urlValue.trim()}><TransText k="knowledge.actions.save" /></Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={textOpen} onOpenChange={setTextOpen}>
        <DialogContent className="max-w-lg rounded-xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle><TransText k="knowledge.dialog.add_text_title" /></DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input placeholder={t("knowledge.input.enter_file_name")} value={textName} onChange={(e) => setTextName(e.target.value)} />
            <Textarea
              placeholder={t("knowledge.input.start_typing")}
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              className="min-h-[140px]"
            />
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setTextOpen(false)}><TransText k="knowledge.actions.cancel" /></Button>
              <Button onClick={addText} disabled={!textContent.trim()}><TransText k="knowledge.actions.save" /></Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
