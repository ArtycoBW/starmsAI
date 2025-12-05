/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Sidebar } from "@/components/sidebar/Sidebar"
import { Button } from "@/components/ui/button"
import { Calendar as CalendarIcon, Columns2, Filter, History, Settings2, Upload, Clock3 } from "lucide-react"
import { useMemo, useState } from "react"
import { DateRange } from "react-day-picker"
import { DateRangeButton } from "@/components/call-history/DateRangeButton"
import { ColumnsDialog } from "@/components/call-history/ColumnsDialog"
import { CustomAttrsDialog } from "@/components/call-history/CustomAttrsDialog"
import { ExportPopover } from "@/components/call-history/ExportPopover"
import { FilterDialog, FilterState } from "@/components/call-history/FilterDialog"
import { MOCK_CALLS } from "@/components/call-history/mocks"
import { Column, DEFAULT_COLUMNS } from "@/components/call-history/types"
import { TransText, useI18n } from "@/i18n"

export default function CallHistoryPage() {
  const { t } = useI18n()
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)
  const [filters, setFilters] = useState<FilterState>({ callId: "", typeCategory: "phone", inbound: false, outbound: false })
  const [columns, setColumns] = useState<Column[]>(DEFAULT_COLUMNS)
  const [customColumns, setCustomColumns] = useState<Column[]>([])
  const [pageSize, setPageSize] = useState(50)
  const [page, setPage] = useState(1)

  const data = useMemo(() => {
    const filtered = MOCK_CALLS.filter((r) => {
      if (dateRange?.from && r.time < dateRange.from.getTime()) return false
      if (dateRange?.to && r.time > new Date(dateRange.to.getFullYear(), dateRange.to.getMonth(), dateRange.to.getDate(), 23, 59, 59).getTime()) return false
      if (filters.callId && !r.sessionId.toLowerCase().includes(filters.callId.toLowerCase())) return false
      if (filters.typeCategory === "phone") {
        if (filters.inbound && r.direction !== "inbound") return false
        if (filters.outbound && r.direction !== "outbound") return false
      } else {
        if (r.channel !== "web") return false
      }
      return true
    })
    return filtered
  }, [dateRange, filters])

  const allColumns = [...columns, ...customColumns]
  const totalPages = Math.max(1, Math.ceil(data.length / pageSize))
  const start = (page - 1) * pageSize
  const pageRows = data.slice(start, start + pageSize)

  const colLabel = (c: Column) => {
    if (!c.i18nKey) return c.label ?? c.key
    const v = t(c.i18nKey)
    return v === c.i18nKey ? c.label ?? c.key : v
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex h-screen w-full bg-background">
        <main className="flex-1 overflow-hidden w-full">
          <div className="flex items-center justify-between px-5 py-3">
            <div className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-muted-foreground" />
              <div className="text-sm font-semibold text-muted-foreground">
                <TransText k="call.title" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" className="gap-2" asChild>
                <span>
                  <CalendarIcon className="h-4 w-4" />
                  <DateRangeButton value={dateRange} onChange={setDateRange} />
                </span>
              </Button>
              <FilterDialog value={filters} onChange={setFilters}>
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  <TransText k="call.filter" />
                </Button>
              </FilterDialog>
              <ColumnsDialog value={columns} onChange={setColumns}>
                <Button variant="outline" className="gap-2">
                  <Columns2 className="h-4 w-4" />
                  <TransText k="call.customize_view" />
                </Button>
              </ColumnsDialog>
              <CustomAttrsDialog onSave={setCustomColumns} current={customColumns}>
                <Button variant="outline" className="gap-2">
                  <Settings2 className="h-4 w-4" />
                  <TransText k="call.custom_attrs" />
                </Button>
              </CustomAttrsDialog>
            </div>
            <div className="flex items-center gap-2">
              <ExportPopover rows={data}>
                <Button variant="outline" className="gap-2">
                  <Upload className="h-4 w-4" />
                  <TransText k="call.export" />
                </Button>
              </ExportPopover>
              <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setDateRange(undefined)}>
                <History className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="h-[calc(100vh-155px)] overflow-x-auto mx-4 mt-4 mb-2 border-border rounded-2xl ">
            <table className="w-full min-w-[1600px] border-collapse">
              <thead className="bg-muted/40 text-xs text-muted-foreground">
                <tr>
                  {allColumns.map((c) => (
                    <th key={c.key} className="border-b border-border p-4 text-left font-medium whitespace-nowrap">
                      {colLabel(c)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-muted/90">
                {pageRows.map((r) => (
                  <tr key={r.sessionId} className="text-sm">
                    {allColumns.map((c) => (
                      <td key={c.key} className="border-b border-border p-4 whitespace-nowrap">
                        {c.render ? c.render(r) : (r as any)[c.key] ?? "—"}
                      </td>
                    ))}
                  </tr>
                ))}
                {data.length === 0 && (
                  <tr>
                    <td className="px-4 py-24 text-center text-sm text-muted-foreground" colSpan={allColumns.length}>
                      <TransText k="call.no_records" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2">
            <div className="text-xs text-muted-foreground">
              {t("call.pagination.page")} {page} {t("call.pagination.of")} {totalPages} · {t("call.pagination.total")}: {data.length}
            </div>
            <div className="flex items-center gap-3">
              <select
                value={pageSize}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  const newTotal = Math.max(1, Math.ceil(data.length / v))
                  setPageSize(v)
                  if (page > newTotal) setPage(newTotal)
                }}
                className="h-8 rounded-md border bg-background px-2 text-sm"
              >
                <option value={10}>{10} {t("call.pagination.per_page_suffix")}</option>
                <option value={20}>{20} {t("call.pagination.per_page_suffix")}</option>
                <option value={50}>{50} {t("call.pagination.per_page_suffix")}</option>
                <option value={100}>{100} {t("call.pagination.per_page_suffix")}</option>
              </select>
              <div className="flex items-center gap-1">
                <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                  <TransText k="call.pagination.prev" />
                </Button>
                <div className="px-3 text-sm">{page}</div>
                <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                  <TransText k="call.pagination.next" />
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
