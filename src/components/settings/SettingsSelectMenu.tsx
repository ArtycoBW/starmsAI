/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/library/utils";
import { useI18n } from "@/i18n";

const items = [
  { labelKey: "ws.menu.general", path: "/settings/workspace" },
  { labelKey: "ws.menu.users", path: "/settings/workspace/users" },
];

export function SettingsSelectMenu() {
  const { t } = useI18n();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 border-r border-border bg-card p-5">
      <p className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
        {t("ws.menu.title")}
      </p>
      <ul className="space-y-1">
        {items.map((i) => {
          const active = pathname === i.path;
          return (
            <li key={i.path}>
              <button
                onClick={() => router.push(i.path)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-[var(--brand-soft)] text-[color:var(--brand)] ring-1 ring-brand"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {t(i.labelKey as any)}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
