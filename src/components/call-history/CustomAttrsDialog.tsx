"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Plus } from "lucide-react"
import { useState } from "react"
import { Column } from "./types"
import { TransText, useI18n } from "@/i18n"

type Attr = { id: string; label?: string; i18nKey?: string; type: "text" | "selector" | "boolean" | "number" }

export function CustomAttrsDialog({
  children,
  onSave,
  current,
}: {
  children: React.ReactNode
  onSave: (cols: Column[]) => void
  current: Column[]
}) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<Attr[]>([])

  const openSync = () => {
    setItems(
      current.map((c) => ({
        id: c.key,
        label: c.label,
        i18nKey: c.i18nKey,
        type: "text",
      }))
    )
    setOpen(true)
  }

  const add = (type: Attr["type"]) => {
    const id = `attr_${crypto.randomUUID().slice(0, 4)}`
    const i18nKey =
      type === "text"
        ? "call.custom.item.text"
        : type === "selector"
        ? "call.custom.item.selector"
        : type === "boolean"
        ? "call.custom.item.boolean"
        : "call.custom.item.number"
    setItems((prev) => [...prev, { id, i18nKey, type }])
  }

  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id))

  const labelOf = (i: Attr) => {
    if (i.i18nKey) {
      const v = t(i.i18nKey)
      return v === i.i18nKey ? i.label ?? i.id : v
    }
    return i.label ?? i.id
  }

  const save = () => {
    const cols: Column[] = items.map((i) => ({
      key: i.id,
      i18nKey: i.i18nKey,
      label: i.i18nKey ? t(i.i18nKey) : i.label ?? i.id,
      render: (r) => (r.custom && r.custom[i.id] != null ? String(r.custom[i.id]) : "—"),
    }))
    onSave(cols)
    setOpen(false)
  }

  return (
    <>
      <span onClick={openSync}>{children}</span>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md! rounded-xl">
          <DialogHeader>
            <DialogTitle><TransText k="call.custom.title" /></DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Plus className="h-4 w-4" />
                  <TransText k="call.custom.add" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-40">
                <DropdownMenuItem onClick={() => add("text")}><TransText k="call.custom.item.text" /></DropdownMenuItem>
                <DropdownMenuItem onClick={() => add("selector")}><TransText k="call.custom.item.selector" /></DropdownMenuItem>
                <DropdownMenuItem onClick={() => add("boolean")}><TransText k="call.custom.item.boolean" /></DropdownMenuItem>
                <DropdownMenuItem onClick={() => add("number")}><TransText k="call.custom.item.number" /></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <ul className="space-y-2">
              {items.map((i) => (
                <li key={i.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2">
                  <span className="text-sm">{labelOf(i)}</span>
                  <Button variant="outline" size="sm" onClick={() => remove(i.id)}>
                    <TransText k="call.custom.remove" />
                  </Button>
                </li>
              ))}
            </ul>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>
                <TransText k="agents.cancel" />
              </Button>
              <Button onClick={save}><TransText k="agents.save" /></Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
