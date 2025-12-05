"use client";

import { Invoice } from "./types";
import { useI18n } from "@/i18n";

export function BillingHistoryTable({ invoices }: { invoices: Invoice[] }) {
  const { t } = useI18n();

  const localizeStatus = (s: string) => {
    const key = `billing.status.${s.toLowerCase()}`;
    return t(key) !== key ? t(key) : s;
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-border h-[80%]">
      <div className="min-w-[800px]">
        <div className="grid grid-cols-[2fr_1fr_4fr_1fr] gap-3 border-b border-border bg-muted/40 p-4 text-xs font-medium text-muted-foreground">
          <div>{t("billing.history.headers.created_at")}</div>
          <div>{t("billing.history.headers.amount")}</div>
          <div>{t("billing.history.headers.details")}</div>
          <div>{t("billing.history.headers.status")}</div>
        </div>

        {invoices.map((inv) => (
          <div key={inv.id} className="grid grid-cols-[2fr_1fr_4fr_1fr] gap-3 border-b border-border p-4 text-sm">
            <div>{new Date(inv.createdAt).toLocaleString()}</div>
            <div>${(inv.amountCents / 100).toFixed(2)}</div>
            <div className="truncate">{inv.details}</div>
            <div className="capitalize">{localizeStatus(inv.status)}</div>
          </div>
        ))}

        {invoices.length === 0 && (
          <div className="grid place-items-center py-20 text-sm text-muted-foreground">
            {t("billing.history.empty")}
          </div>
        )}
      </div>
    </div>
  );
}
