import { CallRecord } from "./types"

const now = Date.now()

export const MOCK_CALLS: CallRecord[] = Array.from({ length: 80 }).map((_, i) => {
  const phone = i % 3 !== 0
  const inbound = i % 2 === 0
  return {
    time: now - i * 36e5,
    durationSec: 80 + (i % 7) * 37,
    channel: phone ? "phone" : "web",
    cost: phone ? 0.02 * (i % 9) : 0,
    sessionId: `sess_${(1000 + i).toString(16)}`,
    endReason: i % 5 === 0 ? "hangup" : "user_end",
    status: i % 9 === 0 ? "failed" : "completed",
    sentiment: i % 4 === 0 ? "positive" : i % 4 === 1 ? "neutral" : "negative",
    from: inbound ? "+1 415 555 00" + (i % 10) : "Agent-0" + (i % 9),
    to: inbound ? "Agent-0" + (i % 9) : "+1 415 555 00" + (i % 10),
    direction: inbound ? "inbound" : "outbound",
    outcome: i % 3 === 0 ? "Resolved" : "Voicemail",
    custom: {},
  }
})
