/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MoreHorizontal, ArrowUpRight, CreditCard } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { BillingHistoryTable } from "@/components/billing/BillingHistoryTable";
import { BillingUsage } from "@/components/billing/BillingUsage";
import { MOCK_INVOICES, MOCK_USAGE } from "@/components/billing/types";
import { TransText, useI18n } from "@/i18n";

export default function BillingPage() {
  const { t } = useI18n();
  const [tab, setTab] = useState<"history" | "usage">("history");

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 bg-background">
        <div className="flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-muted-foreground" />
            <div className="text-sm font-semibold text-muted-foreground">
              <TransText k="billing.title" />
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuItem
                  className="text-red-600 dark:text-red-400"
                  onClick={() => console.log("Stop Service")}
                >
                  <TransText k="billing.menu.stop_service" />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline" className="gap-2" onClick={() => console.log("Change payment methods")}>
              <ArrowUpRight className="h-4 w-4" />
              <TransText k="billing.menu.change_methods" />
            </Button>
            <Button
              className="gap-2 bg-foreground text-background hover:opacity-90"
              onClick={() => console.log("Manage billing info")}
            >
              <ArrowUpRight className="h-4 w-4" />
              <TransText k="billing.menu.manage_info" />
            </Button>
          </div>
        </div>

        <div className="border-b border-border px-5 pb-4">
          <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
            <TabsList>
              <TabsTrigger value="history"><TransText k="billing.tabs.history" /></TabsTrigger>
              <TabsTrigger value="usage"><TransText k="billing.tabs.usage" /></TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {tab === "history" && (
          <div className="p-5">
            <BillingHistoryTable invoices={MOCK_INVOICES} />
          </div>
        )}

        {tab === "usage" && (
          <div className="h-[calc(100vh-150px)] p-5">
            <BillingUsage data={MOCK_USAGE} fullHeight />
          </div>
        )}
      </main>
    </div>
  );
}
