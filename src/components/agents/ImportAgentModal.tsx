"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";
import { useI18n } from "@/i18n";

export function ImportAgentModal({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { t } = useI18n();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-xl bg-card">
        <DialogHeader>
          <DialogTitle>{t("agents.import.title")}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border/80 hover:border-border bg-card/50 py-12 text-center text-muted-foreground">
          <UploadCloud className="mb-3 h-6 w-6 text-muted-foreground" />
          <p className="text-sm">{t("agents.import.drop")}</p>
          <p className="mt-1 text-xs text-muted-foreground/70">{t("agents.import.note")}</p>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>{t("agents.cancel")}</Button>
          <Button disabled className="bg-[var(--brand)] text-[var(--brand-foreground)] hover:opacity-90 disabled:opacity-60">
            {t("agents.save")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
