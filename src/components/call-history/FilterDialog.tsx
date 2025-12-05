/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react"
import { TransText, useI18n } from "@/i18n"

export type FilterState = {
  callId: string
  typeCategory: "phone" | "web"
  inbound: boolean
  outbound: boolean
}

export function FilterDialog({
  children,
  value,
  onChange,
}: {
  children: React.ReactNode
  value: FilterState
  onChange: (v: FilterState) => void
}) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<FilterState>(value)

  const save = () => {
    onChange(draft)
    setOpen(false)
  }

  const openWithSync = () => {
    setDraft(value)
    setOpen(true)
  }

  return (
    <>
      <span onClick={openWithSync}>{children}</span>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md rounded-xl">
          <DialogHeader>
            <DialogTitle><TransText k="call.filter.title" /></DialogTitle>
          </DialogHeader>
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="text-sm font-medium"><TransText k="call.filter.by_call_id" /></div>
              <Input
                placeholder={t("call.filter.call_id.placeholder")}
                value={draft.callId}
                onChange={(e) => setDraft({ ...draft, callId: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium"><TransText k="call.filter.by_type" /></div>
              <RadioGroup value={draft.typeCategory} onValueChange={(v) => setDraft({ ...draft, typeCategory: v as any })}>
                <label className="flex items-center gap-2 py-1">
                  <RadioGroupItem value="phone" />
                  <span><TransText k="call.filter.phone" /></span>
                </label>
                <div className="ml-6 space-y-2">
                  <label className="flex items-center gap-2">
                    <Checkbox checked={draft.inbound} onCheckedChange={(v) => setDraft({ ...draft, inbound: !!v })} />
                    <span><TransText k="call.filter.inbound" /></span>
                  </label>
                  <label className="flex items-center gap-2">
                    <Checkbox checked={draft.outbound} onCheckedChange={(v) => setDraft({ ...draft, outbound: !!v })} />
                    <span><TransText k="call.filter.outbound" /></span>
                  </label>
                </div>
                <label className="mt-2 flex items-center gap-2 py-1">
                  <RadioGroupItem value="web" />
                  <span><TransText k="call.filter.web" /></span>
                </label>
              </RadioGroup>
            </div>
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
