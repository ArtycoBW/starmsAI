"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TransText, useI18n } from "@/i18n";

export function AddTextModal({
  open,
  onOpenChange,
  onAdd,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onAdd: (title: string, content: string) => void;
}) {
  const { t } = useI18n();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handle = () => {
    if (!title.trim()) return;
    onAdd(title.trim(), content);
    setTitle("");
    setContent("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl! rounded-xl bg-card">
        <DialogHeader>
          <DialogTitle><TransText k="knowledge.dialog.add_text_title" /></DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="text-name"><TransText k="knowledge.dialog.file_name" /></Label>
            <Input
              id="text-name"
              placeholder={t("knowledge.input.enter_file_name")}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="text-content"><TransText k="knowledge.dialog.text_content" /></Label>
            <Textarea
              id="text-content"
              placeholder={t("knowledge.input.start_typing")}
              className="min-h-[220px]"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            <TransText k="knowledge.actions.cancel" />
          </Button>
          <Button onClick={handle} className="bg-[var(--brand)] text-[var(--brand-foreground)] hover:opacity-90">
            <TransText k="knowledge.actions.save" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
