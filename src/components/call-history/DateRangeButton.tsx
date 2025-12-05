"use client"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { DateRange } from "react-day-picker"
import { useState } from "react"
import { useI18n } from "@/i18n"

export function DateRangeButton({
  value,
  onChange,
}: {
  value?: DateRange
  onChange: (v: DateRange | undefined) => void
}) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" className="h-8 px-0 font-normal">
          <span className="px-3">
            {value?.from
              ? value.to
                ? `${value.from.toLocaleDateString()} — ${value.to.toLocaleDateString()}`
                : value.from.toLocaleDateString()
              : t("call.date_range")}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          mode="range"
          numberOfMonths={2}
          selected={value}
          onSelect={(v) => onChange(v)}
          defaultMonth={value?.from}
        />
      </PopoverContent>
    </Popover>
  )
}
