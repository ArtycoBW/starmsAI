"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TransText, useI18n } from "@/i18n";

export function AddWebPagesModal({
  open,
  onOpenChange,
  onAdd,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onAdd: (url: string) => void;
}) {
  const { t } = useI18n();
  const [url, setUrl] = useState("");

  const handle = () => {
    if (!url.trim()) return;
    onAdd(url.trim());
    setUrl("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl! rounded-xl bg-card">
        <DialogHeader>
          <DialogTitle><TransText k="knowledge.dialog.add_web_title" /></DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <Label htmlFor="web-url"><TransText k="knowledge.dialog.add_web_url" /></Label>
          <Input
            id="web-url"
            placeholder={t("knowledge.input.enter_url")}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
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
