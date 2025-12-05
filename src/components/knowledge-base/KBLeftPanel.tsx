"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/library/utils";
import { Folder, Plus } from "lucide-react";
import { Separator } from "../ui/separator";
import type { KnowledgeBase } from "@/hooks/useKnowledgeBase";
import { TransText } from "@/i18n";

export function KBLeftPanel({
  items,
  activeId,
  onSelect,
  onOpenAdd,
}: {
  items: KnowledgeBase[];
  activeId: string;
  onSelect: (id: string) => void;
  onOpenAdd: () => void;
}) {
  return (
    <aside className="w-72 shrink-0 border-r border-border bg-card/50 p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-muted-foreground"><TransText k="knowledge.title" /></p>
        <Button size="icon" variant="outline" className="h-7 w-7" onClick={onOpenAdd}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <Separator orientation="horizontal" className="mb-3 h-[1px] bg-border" />
      <ul className="space-y-1">
        {items.map((kb) => {
          const active = kb.id === activeId;
          return (
            <li key={kb.id}>
              <button
                className={cn(
                  "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                  active ? "bg-[var(--brand-soft)] text-[var(--brand)]" : "hover:bg-accent text-foreground"
                )}
                onClick={() => onSelect(kb.id)}
              >
                <Folder className={cn("h-4 w-4", active ? "text-[var(--brand)]" : "text-muted-foreground")} />
                <span className="truncate">{kb.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
