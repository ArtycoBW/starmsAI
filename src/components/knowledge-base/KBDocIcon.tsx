"use client";

import { FileText, Link as LinkIcon, UploadCloud } from "lucide-react";

export function KBDocIcon({ kind }: { kind: "url" | "file" | "text" }) {
  if (kind === "url") return <LinkIcon className="h-4 w-4 text-muted-foreground" />;
  if (kind === "file") return <UploadCloud className="h-4 w-4 text-muted-foreground" />;
  return <FileText className="h-4 w-4 text-muted-foreground" />;
}
