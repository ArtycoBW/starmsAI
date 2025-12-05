"use client"

import { cn } from "@/library/utils"

type Props = {
  icon: React.ReactNode
  title: string
  description: string
  active?: boolean
  onClick?: () => void
}

export default function AgentTypeCard({ icon, title, description, active, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center justify-between rounded-2xl border bg-card p-4 text-left transition",
        "hover:border-[color:var(--brand)]/50 hover:shadow-sm",
        active ? "border-[color:var(--brand)] ring-2 ring-[color:var(--brand)]/40" : "border-border"
      )}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-background">{icon}</div>
        <div>
          <div className="text-sm font-medium">{title}</div>
          <div className="text-xs text-muted-foreground">{description}</div>
        </div>
      </div>
      <span
        className={cn(
          "grid h-5 w-5 place-items-center rounded-full border-2",
          active ? "border-[color:var(--brand)]" : "border-border"
        )}
      >
        <span className={cn("h-2.5 w-2.5 rounded-full", active ? "bg-[color:var(--brand)]" : "bg-transparent")} />
      </span>
    </button>
  )
}
