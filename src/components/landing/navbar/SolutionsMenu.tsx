"use client";

import { MenuContainer } from "./MenuContainer";
import { ListColumn } from "./MenuCommon";
import { BadgeCheck, Blocks, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/i18n";

export function SolutionsMenu() {
  const { t } = useI18n();

  return (
    <MenuContainer>
      <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] gap-5 text-sm">
        <div className="space-y-3">
          <div className="group h-2/5 rounded-2xl border border-border p-4 transition-colors duration-150 ease-out hover:bg-accent">
            <div className="mb-3 flex items-start justify-between gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:bg-[var(--brand-soft)] group-hover:text-[var(--brand)]">
                <BadgeCheck className="h-4 w-4" />
              </span>
              <ArrowUpRight className="mt-1 h-4 w-4 text-muted-foreground/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--brand)]" />
            </div>
            <p className="text-base font-semibold text-foreground">
              {t("nav.solutions.card_funnels_title")}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {t("nav.solutions.card_funnels_desc")}
            </p>
          </div>

          <div className="group h-2/5 rounded-2xl border border-border p-4 transition-colors duration-150 ease-out hover:bg-accent">
            <div className="mb-3 flex items-start justify-between gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:bg-[var(--brand-soft)] group-hover:text-[var(--brand)]">
                <Blocks className="h-4 w-4" />
              </span>
              <ArrowUpRight className="mt-1 h-4 w-4 text-muted-foreground/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--brand)]" />
            </div>
            <p className="text-base font-semibold text-foreground">
              {t("nav.solutions.card_omnichannel_title")}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {t("nav.solutions.card_omnichannel_desc")}
            </p>
          </div>
        </div>

        <ListColumn
          title={t("nav.solutions.column_use_cases")}
          items={[
            { label: t("nav.solutions.item_lead_qualification") },
            { label: t("nav.solutions.item_sales_followups") },
            { label: t("nav.solutions.item_support_level1") },
            { label: t("nav.solutions.item_booking") },
            { label: t("nav.solutions.item_payments") },
          ]}
        />

        <ListColumn
          title={t("nav.solutions.column_operations")}
          items={[
            { label: t("nav.solutions.item_crm_sync") },
            { label: t("nav.solutions.item_analytics") },
            { label: t("nav.solutions.item_ab_tests") },
            { label: t("nav.solutions.item_multilingual") },
            { label: t("nav.solutions.item_handover") },
          ]}
        />

        <ListColumn
          title="Integrations"
          items={[
            { label: "Webflow & WordPress" },
            { label: "Shopify & e-commerce" },
            { label: "HubSpot / Pipedrive CRM" },
            { label: "Go High Level" },
            { label: "Zapier / Make / n8n" },
            { label: "Custom API & webhooks" },
            { label: "See all chat integrations →" },
          ]}
        />
      </div>
    </MenuContainer>
  );
}
