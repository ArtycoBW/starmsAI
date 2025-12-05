"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { useEffect, useState } from "react"
import { Column, DEFAULT_COLUMNS } from "./types"
import { useI18n } from "@/i18n"

export function ColumnsDialog({
  children,
  value,
  onChange,
}: {
  children: React.ReactNode
  value: Column[]
  onChange: (v: Column[]) => void
}) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<string[]>([])

  useEffect(() => {
    if (open) setSelected(value.map((v) => v.key))
  }, [open, value])

  const toggleAll = (checked: boolean) => {
    setSelected(checked ? DEFAULT_COLUMNS.map((c) => c.key) : [])
  }

  const save = () => {
    const next = DEFAULT_COLUMNS.filter((c) => selected.includes(c.key))
    onChange(next)
    setOpen(false)
  }

  const colLabel = (c: Column) => {
    if (!c.i18nKey) return c.label ?? c.key
    const v = t(c.i18nKey)
    return v === c.i18nKey ? c.label ?? c.key : v
  }

  return (
    <>
      <span onClick={() => setOpen(true)}>{children}</span>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-sm! rounded-xl">
          <DialogHeader>
            <DialogTitle>{t("call.customize_view")}</DialogTitle>
          </DialogHeader>
          <div className="max-h-[60vh] space-y-3 overflow-auto pr-1">
            <label className="flex items-center gap-2">
              <Checkbox
                checked={selected.length === DEFAULT_COLUMNS.length}
                onCheckedChange={(v) => toggleAll(!!v)}
              />
              <span>{t("all")}</span>
            </label>
            {DEFAULT_COLUMNS.map((c) => (
              <label key={c.key} className="flex items-center gap-2">
                <Checkbox
                  checked={selected.includes(c.key)}
                  onCheckedChange={(v) =>
                    setSelected((prev) => (v ? [...prev, c.key] : prev.filter((x) => x !== c.key)))
                  }
                />
                <span>{colLabel(c)}</span>
              </label>
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t("Cancel")}
            </Button>
            <Button onClick={save}>{t("Save")}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
