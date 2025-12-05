"use client"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { TransText, useI18n } from "@/i18n"
import { Trash2 } from "lucide-react"
import { useState } from "react"
import { CallRecord } from "./types"

type Job = { id: string; name: string; state: "uploading" | "ready" }

export function ExportPopover({
  children,
  rows,
}: {
  children: React.ReactNode
  rows: CallRecord[]
}) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [jobs, setJobs] = useState<Job[]>([])

  const create = () => {
    const id = crypto.randomUUID()
    const name = `${t("call.title")} (${new Date().toISOString().slice(0, 16).replace("T", " ")})`
    const job: Job = { id, name, state: "uploading" }
    setJobs((j) => [job, ...j])
    setTimeout(() => setJobs((j) => j.map((x) => (x.id === id ? { ...x, state: "ready" } : x))), 1000)
    console.log("Export CSV rows:", rows.length)
  }

  const remove = (id: string) => setJobs((j) => j.filter((x) => x.id !== id))

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent align="end" className="w-80!">
        <div className="mb-2 text-sm font-medium"><TransText k="call.export.title" /></div>
        <div className="mb-3 text-xs text-muted-foreground">
          <TransText k="call.export.note" />
        </div>
        <Button onClick={create} className="mb-3 w-full">
          <TransText k="call.export.create_csv" />
        </Button>
        <div className="space-y-2">
          {jobs.map((j) => (
            <div key={j.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2">
              <div>
                <div className="text-sm">{j.name}.csv</div>
                <div className="text-xs text-muted-foreground">
                  {j.state === "uploading" ? t("call.export.uploading") : t("call.export.ready")}
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => remove(j.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          {jobs.length === 0 && <div className="text-center text-xs text-muted-foreground"><TransText k="call.export.empty" /></div>}
        </div>
      </PopoverContent>
    </Popover>
  )
}
