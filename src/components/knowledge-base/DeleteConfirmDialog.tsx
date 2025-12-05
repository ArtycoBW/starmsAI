"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { TransText } from "@/i18n";

export function DeleteConfirmDialog({
  open,
  onOpenChange,
  title = "Delete Knowledge",
  description = "Are you sure you want to delete this knowledge?",
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title?: string;
  description?: string;
  onConfirm: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-xl">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-red-100 text-red-600">
              <span className="text-lg leading-none">!</span>
            </div>
            <div>
              <DialogTitle className="text-base">{title}</DialogTitle>
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-2 flex justify-end gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            <TransText k="knowledge.actions.cancel" />
          </Button>
          <Button className="bg-black text-white hover:bg-neutral-800" onClick={onConfirm}>
            <TransText k="knowledge.actions.delete" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
