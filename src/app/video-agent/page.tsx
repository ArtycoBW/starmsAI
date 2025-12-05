"use client"

import { Sidebar } from "@/components/sidebar/Sidebar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowRight,
  AtSign,
  Clock,
  FolderOpen,
  Languages,
  MonitorSmartphone,
  Plus,
  Share2,
  Smartphone,
  Sparkles,
  UploadCloud,
  Wand2,
} from "lucide-react"
import { useMemo, useState } from "react"
import { TransText, useI18n } from "@/i18n"

type DurationOption = "auto" | "15" | "30" | "60"
type OrientationOption = "portrait" | "landscape"
type ModelOption = "studio" | "turbo" | "cinematic"

export default function VideoAgentPage() {
  const { t } = useI18n()
  const [prompt, setPrompt] = useState("")
  const [duration, setDuration] = useState<DurationOption>("auto")
  const [orientation, setOrientation] = useState<OrientationOption>("portrait")
  const [model, setModel] = useState<ModelOption>("studio")

  const estimatedTokens = useMemo(() => {
    const text = prompt.trim()
    if (!text) return 0
    const base = Math.ceil(text.length / 4)
    const durationMultiplier = duration === "auto" ? 1 : Number(duration) / 30
    return Math.max(10, Math.round(base * durationMultiplier))
  }, [prompt, duration])

  const canGenerate = prompt.trim().length > 0
  const displayTokens = estimatedTokens || 240

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex flex-1 flex-col bg-background">
        <header className="flex items-center justify-between border-b border-border px-8 py-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-lg font-semibold text-muted-foreground">
              <TransText k="video.header.title" />
            </h1>
          </div>

          <Button
            type="button"
            size="sm"
            className="gap-2 rounded-full bg-[color:var(--brand)] px-4 text-xs font-medium text-[color:var(--brand-foreground)] shadow-sm hover:opacity-90"
          >
            <Share2 className="h-3.5 w-3.5" />
            <TransText k="video.header.share" />
          </Button>
        </header>

        <section className="flex flex-1 flex-col items-center justify-center px-8">
          <div className="w-full max-w-5xl space-y-8">
            <div className="space-y-4 text-center">
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                <span className="block">
                  <TransText k="video.hero.title_line1" />
                </span>
                <span className="block bg-[linear-gradient(90deg,var(--brand),var(--chart-3))] bg-clip-text text-transparent">
                  <TransText k="video.hero.title_line2" />
                </span>
              </h2>
              <p className="mx-auto max-w-xl text-base text-muted-foreground">
                {t("video.hero.subtitle")}
              </p>
            </div>

            <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-4">
              <div className="panel relative flex h-44 w-48 flex-col items-center gap-2 rounded-2xl bg-card/80 px-5 py-6 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted">
                  <Sparkles className="h-5 w-5 text-[color:var(--brand)]" />
                </div>
                <div className="text-sm font-semibold">
                  <TransText k="video.mode.auto.title" />
                </div>
                <p className="text-xs text-muted-foreground">
                  {t("video.mode.auto.description")}
                </p>
              </div>

              <div className="panel relative flex w-52 flex-col items-center gap-2 rounded-3xl border border-[color:var(--brand-soft)] bg-card/90 px-5 py-6 text-center shadow-[0_0_32px_rgba(0,0,0,0.35)] ring-1 ring-[color:var(--brand)]/40">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[color:var(--brand-soft)]">
                  <Wand2 className="h-5 w-5 text-[color:var(--brand)]" />
                </div>
                <div className="text-base font-semibold">
                  <TransText k="video.mode.studio.title" />
                </div>
                <p className="text-sm text-muted-foreground">
                  {t("video.mode.studio.description")}
                </p>
              </div>

              <div className="panel relative flex h-44 w-48 flex-col items-center gap-2 rounded-2xl bg-card/80 px-4 py-6 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted">
                  <Languages className="h-5 w-5 text-[color:var(--brand)]" />
                </div>
                <div className="text-sm font-semibold">
                  <TransText k="video.mode.language.title" />
                </div>
                <p className="text-xs text-muted-foreground">
                  {t("video.mode.language.description")}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-8 pb-8">
          <div className="mx-auto w-full max-w-4xl rounded-2xl border border-border bg-card/90 shadow-lg backdrop-blur">
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={t("video.prompt.placeholder")}
              className="min-h-[70px] resize-none border-0 bg-transparent p-5 text-sm focus-visible:ring-0"
            />

            <div className="flex flex-wrap items-center gap-2 px-4 pb-3 pt-2 text-xs">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="gap-2 rounded-full"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="min-w-[210px] rounded-2xl border border-border bg-card shadow-lg"
                >
                  <DropdownMenuItem className="flex items-center gap-2">
                    <FolderOpen className="h-4 w-4 text-muted-foreground" />
                    <span>
                      <TransText k="video.assets.choose" />
                    </span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center gap-2">
                    <UploadCloud className="h-4 w-4 text-muted-foreground" />
                    <span>
                      <TransText k="video.assets.upload" />
                    </span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center gap-2">
                    <AtSign className="h-4 w-4 text-muted-foreground" />
                    <span>
                      <TransText k="video.assets.reference" />
                    </span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Select
                value={duration}
                onValueChange={(value) => setDuration(value as DurationOption)}
              >
                <SelectTrigger className="flex h-8 w-[100px] items-center gap-1 rounded-full border-border bg-muted/40 px-3 text-xs">
                  <Clock className="h-3 w-3" />
                  <SelectValue placeholder={t("video.duration.auto")} />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border border-border bg-card shadow-lg">
                  <SelectItem value="auto">
                    <TransText k="video.duration.auto" />
                  </SelectItem>
                  <SelectItem value="15">
                    <TransText k="video.duration.15" />
                  </SelectItem>
                  <SelectItem value="30">
                    <TransText k="video.duration.30" />
                  </SelectItem>
                  <SelectItem value="60">
                    <TransText k="video.duration.60" />
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={model}
                onValueChange={(value) => setModel(value as ModelOption)}
              >
                <SelectTrigger className="flex h-8 w-[140px] items-center gap-1 rounded-full border-border bg-muted/40 px-3 text-xs">
                  <Wand2 className="h-3 w-3" />
                  <SelectValue placeholder={t("video.model.label")} />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border border-border bg-card shadow-lg">
                  <SelectItem value="studio">
                    <TransText k="video.model.studio" />
                  </SelectItem>
                  <SelectItem value="turbo">
                    <TransText k="video.model.turbo" />
                  </SelectItem>
                  <SelectItem value="cinematic">
                    <TransText k="video.model.cinematic" />
                  </SelectItem>
                </SelectContent>
              </Select>

              <div className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 p-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className={`h-7 w-7 rounded-full text-muted-foreground ${
                    orientation === "portrait"
                      ? "bg-[color:var(--brand)] text-[color:var(--brand-foreground)]"
                      : ""
                  }`}
                  onClick={() => setOrientation("portrait")}
                >
                  <Smartphone className="h-3 w-3" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className={`h-7 w-7 rounded-full text-muted-foreground ${
                    orientation === "landscape"
                      ? "bg-[color:var(--brand)] text-[color:var(--brand-foreground)]"
                      : ""
                  }`}
                  onClick={() => setOrientation("landscape")}
                >
                  <MonitorSmartphone className="h-3 w-3" />
                </Button>
              </div>

              <div className="ml-auto flex items-center gap-3">
                <div className="flex flex-col items-end leading-tight">
                  <span className="text-[0.7rem] uppercase tracking-wide text-muted-foreground">
                    {t("video.tokens.label")}
                  </span>
                  <span className="text-xs font-medium text-[color:var(--brand)]">
                    ≈ {displayTokens.toLocaleString()} {t("video.tokens.unit")}
                  </span>
                </div>

                <Button
                  type="button"
                  size="icon"
                  disabled={!canGenerate}
                  className="h-9 w-9 rounded-full bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90 disabled:opacity-60"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
