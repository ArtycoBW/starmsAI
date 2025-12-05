/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Pencil, Trash2, Check } from "lucide-react";
import { FileThumb, pickExt } from "./FileThumb";
import type { KnowledgeDocument } from "@/hooks/useKnowledgeDocuments";
import type { Doc } from "./types";
import { useI18n } from "@/i18n";

type RowDoc = KnowledgeDocument | Doc;

type Props = {
  doc: RowDoc;
  editable?: boolean;
  allowRename?: boolean;
  onRename?: (id: string, nextName: string) => void;
  onRemove?: (id: string) => void;
  onDownload?: (doc: RowDoc) => void;
};

function isRemote(d: RowDoc): d is KnowledgeDocument {
  return "knowledge_base" in d || "source_type" in d || "file_url" in d || "original_url" in d;
}
function getId(d: RowDoc) { return (d as any).id as string; }
function getTitle(d: RowDoc) { return (d as any).title as string; }

export function KBDocRow({ doc, editable, allowRename = true, onRename, onRemove, onDownload }: Props) {
  const { t } = useI18n();
  const [isEditing, setIsEditing] = useState(false);
  const [val, setVal] = useState(getTitle(doc));
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (isEditing) inputRef.current?.focus(); }, [isEditing]);
  useEffect(() => { setVal(getTitle(doc)); }, [doc]);

  const finishEdit = () => {
    setIsEditing(false);
    const next = val.trim();
    const id = getId(doc);
    if (next && next !== getTitle(doc)) onRename?.(id, next);
    else setVal(getTitle(doc));
  };

  const title = getTitle(doc);
  const ext = pickExt(title);

  const sizeNum = isRemote(doc) ? Number((doc as any).size ?? 0) : Number((doc as any).size ?? 0);
  const showSize = isRemote(doc) ? Boolean((doc as any).file_url) && sizeNum > 0 : false;
  const subtitle = isRemote(doc)
    ? ((doc as any).original_url ? t("knowledge.doc.url") : (doc as any).file_url ? t("knowledge.doc.file") : t("knowledge.doc.document"))
    : ((doc as any).kind === "url" ? t("knowledge.doc.url") : (doc as any).kind === "file" ? t("knowledge.doc.file") : t("knowledge.doc.text"));

  return (
    <li className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <FileThumb ext={ext} />
        <div className="min-w-0">
          {!editable || !allowRename || !isEditing ? (
            <p className="truncate text-sm font-medium">{val}</p>
          ) : (
            <input
              ref={inputRef}
              className="w-full rounded-md border border-border bg-background px-2 py-1 text-sm"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              onBlur={finishEdit}
              onKeyDown={(e) => e.key === "Enter" && finishEdit()}
              placeholder={t("knowledge.input.enter")}
            />
          )}

          <p className="text-xs text-muted-foreground">
            {subtitle}{showSize ? ` · ${formatSize(sizeNum)}` : ""}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {!editable && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onDownload?.(doc)}
            aria-label={t("knowledge.aria.download_open")}
          >
            <Download className="h-4 w-4" />
          </Button>
        )}

        {editable && allowRename && !isEditing && (
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsEditing(true)}>
            <Pencil className="h-4 w-4" />
          </Button>
        )}
        {editable && allowRename && isEditing && (
          <Button variant="ghost" size="icon" className="h-8 w-8 text-[var(--brand)]" onClick={finishEdit}>
            <Check className="h-4 w-4" />
          </Button>
        )}

        {editable && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onRemove?.(getId(doc))}
            aria-label={t("knowledge.actions.delete")}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    </li>
  );
}

function formatSize(b: number) {
  if (!b) return "";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${Math.round(b / 102.4) / 10} KB`;
  return `${Math.round(b / 104857.6) / 10} MB`;
}
