"use client";

import type { KnowledgeDocument } from "@/hooks/useKnowledgeDocuments";
import { KBDocIcon } from "./KBDocIcon";
import { useI18n } from "@/i18n";

export function KBDocCard({ doc }: { doc: KnowledgeDocument }) {
  const { t } = useI18n();
  const subtitle = doc.original_url
    ? t("knowledge.doc.url")
    : doc.file_url
    ? t("knowledge.doc.file")
    : t("knowledge.doc.document");

  return (
    <li className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
      <div className="grid place-items-center rounded-md border border-border bg-background p-2">
        <KBDocIcon kind={doc.original_url ? "url" : "file"} />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{doc.title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
    </li>
  );
}
