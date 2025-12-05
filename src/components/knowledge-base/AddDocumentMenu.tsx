"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FileText, Link as LinkIcon, Plus, UploadCloud } from "lucide-react";
import { TransText } from "@/i18n";

export function AddDocumentMenu({
  onAddWeb,
  onAddFiles,
  onAddText,
}: {
  onAddWeb: () => void;
  onAddFiles: (files: FileList | null) => void;
  onAddText: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Plus className="h-4 w-4" /> <TransText k="knowledge.add" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuItem className="flex cursor-pointer items-start gap-3" onClick={onAddWeb}>
          <div className="rounded-md border border-border bg-background p-2">
            <LinkIcon className="h-4 w-4 text-muted-foreground" />
          </div>
          <div>
            <div className="text-sm font-medium"><TransText k="knowledge.add_web" /></div>
            <div className="text-xs text-muted-foreground"><TransText k="knowledge.add_web_hint" /></div>
          </div>
        </DropdownMenuItem>

        <label className="flex cursor-pointer items-start gap-3 px-2 py-1.5 hover:bg-accent">
          <input type="file" multiple className="hidden" onChange={(e) => onAddFiles(e.target.files)} />
          <div className="rounded-md border border-border bg-background p-2">
            <UploadCloud className="h-4 w-4 text-muted-foreground" />
          </div>
          <div>
            <div className="text-sm font-medium"><TransText k="knowledge.add_files" /></div>
            <div className="text-xs text-muted-foreground"><TransText k="knowledge.file_size_hint" /></div>
          </div>
        </label>

        <DropdownMenuItem className="flex cursor-pointer items-start gap-3" onClick={onAddText}>
          <div className="rounded-md border border-border bg-background p-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
          </div>
          <div>
            <div className="text-sm font-medium"><TransText k="knowledge.add_text" /></div>
            <div className="text-xs text-muted-foreground"><TransText k="knowledge.add_text_hint" /></div>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
