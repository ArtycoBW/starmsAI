import type { KB } from "./types"

const KEY = "kb_store_v1"

export function loadKBs(): KB[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as KB[]) : []
  } catch {
    return []
  }
}

export function saveKBs(items: KB[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(KEY, JSON.stringify(items))
}