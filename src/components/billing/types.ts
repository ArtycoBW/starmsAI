export type Invoice = {
  id: string
  createdAt: number
  amountCents: number
  details: string
  status: "paid" | "open" | "refunded"
}

export const MOCK_INVOICES: Invoice[] = Array.from({ length: 8 }).map((_, i) => ({
  id: `inv_${i + 1}`,
  createdAt: Date.now() - i * 86400000,
  amountCents: 499 + i * 199,
  details: `Monthly subscription ${i + 1}`,
  status: i % 3 === 0 ? "paid" : i % 3 === 1 ? "open" : "refunded",
}))

export type UsagePoint = { date: string; cost: number; minutes: number }
export type ProviderCost = { name: string; cost: number }
export type UsageDataset = { daily: UsagePoint[]; weekly: UsagePoint[]; providers: ProviderCost[]; providersMax: number }

const days = Array.from({ length: 24 }).map((_, i) => ({
  date: new Date(Date.now() - (23 - i) * 86400000).toISOString().slice(0, 10),
  cost: Number((Math.random() * 4).toFixed(2)),
  minutes: Math.round(Math.random() * 40),
}))

const weeks = Array.from({ length: 10 }).map((_, i) => ({
  date: new Date(Date.now() - (9 - i) * 7 * 86400000).toISOString().slice(0, 10),
  cost: Number((Math.random() * 15).toFixed(2)),
  minutes: Math.round(Math.random() * 200),
}))

const providers: ProviderCost[] = [
  { name: "Twilio", cost: 12.4 },
  { name: "Telnyx", cost: 8.9 },
  { name: "Vonage", cost: 5.1 },
]

export const MOCK_USAGE: UsageDataset = {
  daily: days,
  weekly: weeks,
  providers,
  providersMax: Math.max(...providers.map((p) => p.cost)),
}