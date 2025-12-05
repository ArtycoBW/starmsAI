/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { DateRangeButton } from "@/components/call-history/DateRangeButton";
import { Button } from "@/components/ui/button";
import { useEffect, useMemo, useState } from "react";
import { DateRange } from "react-day-picker";
import { Bar, BarChart, CartesianGrid, Legend, Line, ResponsiveContainer, LineChart as RLineChart, Tooltip, XAxis, YAxis } from "recharts";
import { UsageDataset } from "./types";
import { useI18n } from "@/i18n";

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border border-border p-4">
      <div className="text-xs text-muted-foreground">{title}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}

function Tip({ active, payload, label }: any) {
  const { t } = useI18n();
  if (!active || !payload?.length) return null;

  const labelFor = (key: string) =>
    key === "cost" ? t("billing.usage.tooltip.cost")
    : key === "minutes" ? t("billing.usage.tooltip.minutes")
    : key;

  return (
    <div className="rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow">
      <div className="mb-1 font-medium">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-sm" style={{ background: p.color }} />
          <span className="capitalize">{labelFor(p.dataKey)}</span>: {p.dataKey === "cost" ? `$${p.value}` : p.value}
        </div>
      ))}
    </div>
  );
}

export function BillingUsage({ data, fullHeight }: { data: UsageDataset; fullHeight?: boolean }) {
  const { t } = useI18n();
  const [range, setRange] = useState<DateRange | undefined>(undefined);
  const [mode, setMode] = useState<"day" | "week">("day");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const check = () => setDark(document.documentElement.classList.contains("dark"));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  const filtered = useMemo(() => {
    const pts = mode === "day" ? data.daily : data.weekly;
    if (!range?.from && !range?.to) return pts;
    return pts.filter((p) => {
      const tms = new Date(p.date).getTime();
      if (range?.from && tms < range.from.getTime()) return false;
      if (range?.to && tms > range.to.getTime()) return false;
      return true;
    });
  }, [data, mode, range]);

  const totalCost = filtered.reduce((s, p) => s + p.cost, 0);
  const totalMins = Math.round(filtered.reduce((s, p) => s + p.minutes, 0));
  const avg = totalMins === 0 ? 0 : totalCost / totalMins;

  const chartData = filtered.map((p) => ({
    date: new Date(p.date).toLocaleDateString(),
    cost: Number(p.cost.toFixed(2)),
    minutes: p.minutes,
  }));

  const textColor = dark ? "#ffffff" : "rgba(0,0,0,0.8)";
  const gridColor = dark ? "rgba(255,255,255,0.12)" : "hsl(var(--border))";
  const brand = "var(--brand)";
  const brandSoft = "oklch(0.70 0.17 270)";

  return (
    <div className={fullHeight ? "flex h-full min-h-0 flex-col gap-4" : "space-y-4"}>
      <div className="flex items-center gap-2">
        <Button variant="outline" className="gap-2" asChild>
          <span>
            <DateRangeButton value={range} onChange={setRange} />
          </span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <StatCard title={t("billing.usage.total_cost")} value={`$${totalCost.toFixed(2)}`} />
        <StatCard title={t("billing.usage.call_minutes")} value={`${totalMins} mins`} />
        <StatCard title={t("billing.usage.avg_cost_per_min")} value={`$${avg.toFixed(2)}`} />
      </div>

      <div className={`grid gap-4 lg:grid-cols-2 ${fullHeight ? "flex-1 min-h-0 grid-cols-1 lg:grid-cols-2" : ""}`}>
        <div className="flex min-h-0 flex-col rounded-xl border border-border p-3">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-medium">{t("billing.usage.cost_chart.title")}</div>
            <div className="rounded-md border border-border p-1 text-xs">
              <button className={`rounded px-2 py-1 ${mode === "day" ? "bg-muted" : ""}`} onClick={() => setMode("day")}>
                {t("billing.usage.period.day")}
              </button>
              <button className={`rounded px-2 py-1 ${mode === "week" ? "bg-muted" : ""}`} onClick={() => setMode("week")}>
                {t("billing.usage.period.week")}
              </button>
            </div>
          </div>
          <div className={`${fullHeight ? "flex-1 min-h-0" : "h-[260px]"}`}>
            <ResponsiveContainer width="100%" height="100%">
              <RLineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid stroke={gridColor} strokeOpacity={0.5} vertical={false} />
                <XAxis dataKey="date" tick={{ fill: textColor }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: textColor }} tickLine={false} axisLine={false} />
                <Tooltip content={<Tip />} />
                <Line
                  type="monotone"
                  dataKey="cost"
                  stroke={brand}
                  strokeWidth={2.2}
                  dot={false}
                  activeDot={{ r: 5, strokeWidth: 2, stroke: "hsl(var(--background))", fill: brand as any }}
                />
                <Line
                  type="monotone"
                  dataKey="minutes"
                  stroke={brandSoft}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 2, stroke: "hsl(var(--background))", fill: brandSoft as any }}
                />
              </RLineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex min-h-0 flex-col rounded-xl border border-border p-3">
          <div className="mb-2 text-sm font-medium">{t("billing.usage.provider_chart.title")}</div>
          <div className={`${fullHeight ? "flex-1 min-h-0" : "h-[260px]"}`}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.providers}>
                <CartesianGrid stroke={gridColor} strokeOpacity={0.5} vertical={false} />
                <XAxis dataKey="name" tick={{ fill: textColor }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: textColor }} tickLine={false} axisLine={false} />
                <Tooltip content={<Tip />} />
                <Legend wrapperStyle={{ color: textColor }} />
                <Bar dataKey="cost" fill={brand} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
