/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { cn } from "@/library/utils";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { NAV_SECTIONS } from "./nav.config";
import { SETTINGS_ITEMS } from "./settings-nav.config";
import { TransText, useI18n } from "@/i18n";

export function SidebarNav() {
  const router = useRouter();
  const pathname = usePathname();
  const inSettings = pathname?.startsWith("/settings");
  const { t } = useI18n();

  if (inSettings) {
    return (
      <div className="mt-3 space-y-4">
        <button
          onClick={() => router.push("/agents")}
          className="inline-flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          <TransText k="nav.go_back" />
        </button>

        <ul className="space-y-1">
          {SETTINGS_ITEMS.map((item) => {
            const active = pathname === item.path || pathname.startsWith(item.path + "/");
            return (
              <li key={item.path}>
                <button
                  onClick={() => router.push(item.path)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors",
                    active ? "bg-[var(--brand-soft)] text-[var(--brand)] font-medium" : "text-muted-foreground hover:bg-accent"
                  )}
                  data-tour={`sidebar.item.${item.labelKey}`}
                >
                  <span className={cn("text-muted-foreground", active && "text-[var(--brand)]")}>{item.icon}</span>
                  <span>{t(item.labelKey as any)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-5">
      {NAV_SECTIONS.map((section) => (
        <div key={section.titleKey}>
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-muted-foreground" data-tour={`sidebar.section.${section.titleKey}`}>
            {t(section.titleKey as any)}
          </p>
          <ul className="space-y-1">
            {section.items.map((item) => {
              const active = pathname === item.path || pathname.startsWith(item.path + "/");
              return (
                <li key={item.path}>
                  <button
                    onClick={() => router.push(item.path)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors",
                      active ? "bg-[var(--brand-soft)] text-[var(--brand)] font-medium" : "text-muted-foreground hover:bg-accent"
                    )}
                    data-tour={`sidebar.item.${item.labelKey}`}
                  >
                    <span className={cn("text-muted-foreground", active && "text-[var(--brand)]")}>{item.icon}</span>
                    <span>{t(item.labelKey as any)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
