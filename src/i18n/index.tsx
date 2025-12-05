"use client"

import { AnimatePresence, motion } from "framer-motion"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { agentsBundle } from "./bundles/agents"
import { apiKeysBundle } from "./bundles/apiKeys"
import { billingBundle } from "./bundles/billing"
import { callHistoryBundle } from "./bundles/callHistory"
import { invitesBundle } from "./bundles/invites"
import { knowledgeBaseBundle } from "./bundles/knowledgeBase"
import { phoneNumbersBundle } from "./bundles/phoneNumbers"
import { videoAgentBundle } from "./bundles/videoAgent"
import { workspaceSettingsBundle } from "./bundles/workspaceSettings"
import { dictionary as core } from "./dictionary"
import { navBarBundle } from "./bundles/navBar"
import { heroBundle } from "./bundles/heroLanding"

type Lang = keyof typeof core
type Dir = "ltr" | "rtl"
const rtl = new Set<Lang>(["ar"])

const merged: Record<string, Record<string, string>> = JSON.parse(
  JSON.stringify(core),
)
function mergeBundle(bundle: Partial<Record<Lang, Record<string, string>>>) {
  for (const lang of Object.keys(bundle) as Lang[]) {
    merged[lang] = { ...(merged[lang] || {}), ...(bundle[lang] || {}) }
  }
}
mergeBundle(agentsBundle)
mergeBundle(billingBundle)
mergeBundle(callHistoryBundle)
mergeBundle(knowledgeBaseBundle)
mergeBundle(phoneNumbersBundle)
mergeBundle(invitesBundle)
mergeBundle(apiKeysBundle)
mergeBundle(workspaceSettingsBundle)
mergeBundle(videoAgentBundle)
mergeBundle(navBarBundle)
mergeBundle(heroBundle)

type Ctx = {
  lang: Lang
  dir: Dir
  setLang: (l: Lang) => void
  t: (k: string) => string
}

const I18nCtx = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en")
  const dir: Dir = rtl.has(lang) ? "rtl" : "ltr"

  useEffect(() => {
    const saved = (localStorage.getItem("lang-code") as Lang) || "en"
    setLangState(saved)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang)
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem("lang-code", l)
    document.cookie = `lang=${l}; Path=/; Max-Age=31536000; SameSite=Lax`
  }

  const t = (k: string) => merged[lang]?.[k] ?? merged.en?.[k] ?? k
  const value = useMemo(() => ({ lang, dir, setLang, t }), [lang, dir])

  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nCtx)
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider")
  return ctx
}

export function TransText({ k, className }: { k: string; className?: string }) {
  const { t, lang, dir } = useI18n()
  return (
    <AnimatePresence mode="popLayout">
      <motion.span
        key={`${k}-${lang}`}
        dir={dir}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.15 }}
        className={className}
      >
        {t(k)}
      </motion.span>
    </AnimatePresence>
  )
}
