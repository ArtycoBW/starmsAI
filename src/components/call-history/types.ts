export type CallRecord = {
  time: number
  durationSec: number
  channel: "phone" | "web"
  cost: number
  sessionId: string
  endReason: string
  status: "completed" | "failed" | "in-progress"
  sentiment: "positive" | "neutral" | "negative"
  from: string
  to: string
  direction: "inbound" | "outbound"
  outcome: string
  custom?: Record<string, string | number | boolean>
}

export type Column = {
  key: string
  i18nKey?: string
  label?: string
  render?: (row: CallRecord) => React.ReactNode
}

const fmtTime = (t: number) =>
  new Date(t).toLocaleString(undefined, { hour12: false })
const fmtDur = (s: number) => `${Math.floor(s / 60)}m ${s % 60}s`
const fmtCost = (v: number) => `$${v.toFixed(2)}`

export const DEFAULT_COLUMNS: Column[] = [
  { key: "time", i18nKey: "call.col.time", label: "Time", render: (r) => fmtTime(r.time) },
  { key: "duration", i18nKey: "call.col.duration", label: "Duration", render: (r) => fmtDur(r.durationSec) },
  { key: "channel", i18nKey: "call.col.channel", label: "Channel Type", render: (r) => (r.channel === "phone" ? "Phone" : "Web") },
  { key: "cost", i18nKey: "call.col.cost", label: "Cost", render: (r) => fmtCost(r.cost) },
  { key: "sessionId", i18nKey: "call.col.session_id", label: "Session ID", render: (r) => r.sessionId },
  { key: "endReason", i18nKey: "call.col.end_reason", label: "End Reason", render: (r) => r.endReason },
  { key: "status", i18nKey: "call.col.status", label: "Session Status", render: (r) => r.status },
  { key: "sentiment", i18nKey: "call.col.sentiment", label: "User Sentiment", render: (r) => r.sentiment },
  { key: "from", i18nKey: "call.col.from", label: "From" },
  { key: "to", i18nKey: "call.col.to", label: "To" },
  { key: "direction", i18nKey: "call.col.direction", label: "Direction", render: (r) => r.direction },
  { key: "outcome", i18nKey: "call.col.outcome", label: "Session Outcome", render: (r) => r.outcome },
]
