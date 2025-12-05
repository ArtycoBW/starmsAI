"use client"

import { cn } from "@/library/utils"
import {
  SlidersHorizontal,
  Calendar,
  HelpCircle,
  MessageSquare,
  ShoppingCart,
  Wallet,
  Plus,
  Phone
} from "lucide-react"

type Props = {
  title: string
  subtitle?: string
  chips?: string[]
  active?: boolean
  onClick?: () => void
  isBlank?: boolean
}

function chipIcon(label: string) {
  const l = label.toLowerCase()
  if (l.includes("greet") || l.includes("intro") || l.includes("warm")) return <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
  if (l.includes("schedule") || l.includes("resched") || l.includes("appointment") || l.includes("viewing")) return <Calendar className="h-5 w-5 text-muted-foreground" />
  if (l.includes("question") || l.includes("screen") || l.includes("ask")) return <HelpCircle className="h-5 w-5 text-muted-foreground" />
  if (l.includes("chat") || l.includes("message")) return <MessageSquare className="h-5 w-5 text-muted-foreground" />
  if (l.includes("order") || l.includes("retail")) return <ShoppingCart className="h-5 w-5 text-muted-foreground" />
  if (l.includes("refund") || l.includes("payment")) return <Wallet className="h-5 w-5 text-muted-foreground" />
  return <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
}

function Chip({ label }: { label: string }) {
  return (
    <div className="grid items-center gap-1 rounded-[10px] border border-border bg-card p-4 text-xs font-medium w-full h-24">
      {chipIcon(label)}
      <span className="font-medium text-muted-foreground">{label}</span>
    </div>
  )
}

export default function TemplateCard({ title, subtitle, chips = [], active, onClick, isBlank }: Props) {
  const isActive = !!active
  const isSinglePrompt = !isBlank && chips.length === 0

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative w-full rounded-2xl border bg-card p-4 text-left transition",
        "hover:border-[color:var(--brand)]/50 hover:shadow-sm",
        isActive ? "border-[color:var(--brand)] ring-2 ring-[color:var(--brand)]/40" : "border-border",
        "h-56"
      )}
    >
      {isBlank ? (
        <div className="flex h-full flex-col items-center justify-center gap-4">
          <div className={cn(
            "grid h-28 w-44 place-items-center rounded-xl border bg-background",
            "border-border group-hover:border-[color:var(--brand)]/40"
          )}>
            <Plus className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="text-sm font-medium">{title}</div>
          {subtitle ? <div className="text-center text-xs text-muted-foreground -mt-1">{subtitle}</div> : null}
        </div>
      ) : (
        <div className="flex h-full flex-col justify-center">
          {isSinglePrompt ? (
            <div className="flex items-center w-3/5">
              <div className="grid items-center gap-1 rounded-[10px] border border-border bg-card p-4 text-xs font-medium w-full h-24">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium text-muted-foreground">{title}</span>
              </div>
            </div>            
          ) : (
            <div className="flex min-h-16 gap-3">
              {chips.slice(0, 2).map((c) => (
                <div key={c} className="flex items-center w-1/2">
                  <Chip label={c} />
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 line-clamp-1 text-sm font-semibold">{title}</div>
          {subtitle ? (
            <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">{subtitle}</div>
          ) : null}
        </div>
      )}
    </button>
  )
}
