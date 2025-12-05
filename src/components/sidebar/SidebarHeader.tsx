/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUser } from "@/hooks/useUser";
import { useWorkspaces } from "@/hooks/useWorkspaces";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { WorkspaceModal } from "../workspaces/WorkspaceModal";
import { useWorkspace } from "@/providers/WorkspaceProvider";
import { useI18n } from "@/i18n";

export function SidebarHeader() {
  const { t } = useI18n();
  const { data: user } = useUser();
  const { data: workspaces } = useWorkspaces();
  const { activeWorkspace, setActiveWorkspace } = useWorkspace();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (workspaces?.length && !activeWorkspace) {
      const savedSlug = localStorage.getItem("active_workspace");
      const found = workspaces.find((w: any) => w.slug === savedSlug) || workspaces[0];
      setActiveWorkspace(found);
    }
  }, [workspaces, activeWorkspace, setActiveWorkspace]);

  return (
    <div>
      <div className="mb-6 flex items-center gap-2" data-tour="sidebar.brand">
        <div className="flex h-8 w-8 items-center justify-center">
          <Image
            src="/logo.png"
            alt="Starms AI"
            width={32}
            height={32}
            className="h-8 w-8"
          />
        </div>
        <h1 className="text-lg font-semibold">STARMS AI</h1>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-between border-border bg-card hover:bg-accent"
            data-tour="sidebar.ws-switcher"
          >
            <div className="flex items-center gap-2">
              <div
                className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-semibold"
                style={{ background: "var(--brand)", color: "var(--brand-foreground)" }}
              >
                {activeWorkspace?.name?.[0]?.toUpperCase() || "A"}
              </div>
              <span className="truncate text-sm font-medium">
                {activeWorkspace?.name || "Workspace"}
              </span>
            </div>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>{t("header.workspaces")}</DropdownMenuLabel>

          {workspaces?.map((w: any) => (
            <DropdownMenuItem
              key={w.id}
              onClick={() => setActiveWorkspace(w)}
              className={`flex cursor-pointer items-center gap-2 ${
                activeWorkspace?.slug === w.slug ? "bg-accent" : ""
              }`}
            >
              <div
                className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-semibold"
                style={{ background: "var(--brand)", color: "var(--brand-foreground)" }}
              >
                {w.name?.[0]?.toUpperCase()}
              </div>
              <span className="truncate">{w.name}</span>
            </DropdownMenuItem>
          ))}

          <DropdownMenuSeparator className="mx-2" />
          <DropdownMenuItem
            className="cursor-pointer text-[var(--brand)]"
            onClick={() => setIsModalOpen(true)}
          >
            {t("header.add_workspace")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <WorkspaceModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
