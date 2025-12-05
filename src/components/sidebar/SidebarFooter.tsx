/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { useLogout } from "@/hooks/useLogout";
import { useUser } from "@/hooks/useUser";
import { useI18n } from "@/i18n";
import { Bell, Check, HelpCircle, LogOut, Moon, Sun } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { FreeTrialCard } from "./FreeTrialCard";
import { useNextStep } from "nextstepjs";

const BRANDS = ["indigo", "blue", "rose", "orange", "green", "teal"] as const;
type Brand = (typeof BRANDS)[number];

const LANGS = [
  { code: "ar", label: "Arabic", flag: "sa" },
  { code: "bg", label: "Bulgarian", flag: "bg" },
  { code: "zh", label: "Chinese", flag: "cn" },
  { code: "hr", label: "Croatian", flag: "hr" },
  { code: "cs", label: "Czech", flag: "cz" },
  { code: "da", label: "Danish", flag: "dk" },
  { code: "nl", label: "Dutch", flag: "nl" },
  { code: "en", label: "English", flag: "gb" },
  { code: "fil", label: "Filipino", flag: "ph" },
  { code: "fi", label: "Finnish", flag: "fi" },
  { code: "fr", label: "French", flag: "fr" },
  { code: "de", label: "German", flag: "de" },
  { code: "el", label: "Greek", flag: "gr" },
  { code: "hi", label: "Hindi", flag: "in" },
  { code: "id", label: "Indonesian", flag: "id" },
  { code: "it", label: "Italian", flag: "it" },
  { code: "ja", label: "Japanese", flag: "jp" },
  { code: "ko", label: "Korean", flag: "kr" },
  { code: "ms", label: "Malay", flag: "my" },
  { code: "pl", label: "Polish", flag: "pl" },
  { code: "pt", label: "Portuguese", flag: "pt" },
  { code: "ro", label: "Romanian", flag: "ro" },
  { code: "ru", label: "Russian", flag: "ru" },
  { code: "sk", label: "Slovak", flag: "sk" },
  { code: "es", label: "Spanish", flag: "es" },
  { code: "sv", label: "Swedish", flag: "se" },
  { code: "tl", label: "Tagalog", flag: "ph" },
  { code: "ta", label: "Tamil", flag: "in" },
  { code: "tr", label: "Turkish", flag: "tr" },
  { code: "uk", label: "Ukrainian", flag: "ua" },
  { code: "vi", label: "Vietnamese", flag: "vn" }
] as const;

function setCookie(name: string, value: string) {
  document.cookie = `${name}=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export function SidebarFooter() {
  const { t, lang, setLang } = useI18n();
  const { data: user } = useUser();
  const logout = useLogout(() => (window.location.href = "/login"));
  const { startNextStep } = useNextStep();

  const [brand, setBrand] = useState<Brand>("indigo");
  const [isDark, setIsDark] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const currentLang = useMemo(() => LANGS.find((l) => l.code === lang) ?? LANGS.find((l) => l.code === "en")!, [lang]);

  const applyBrand = (b: Brand) => document.documentElement.setAttribute("data-brand", b);
  const applyScheme = (dark: boolean) => document.documentElement.classList.toggle("dark", dark);

  useEffect(() => {
    const savedBrand = (localStorage.getItem("brand-accent") as Brand) || "indigo";
    setBrand(savedBrand);
    applyBrand(savedBrand);
    const savedScheme = (localStorage.getItem("color-scheme") as "dark" | "light") || "light";
    const dark = savedScheme === "dark";
    setIsDark(dark);
    applyScheme(dark);
  }, []);

  useEffect(() => {
    const handler = (e: any) => {
      const open = !!e.detail?.open;
      setMenuOpen(open);
      if (open) {
        requestAnimationFrame(() => {
          setTimeout(() => window.dispatchEvent(new Event("tour:recalc")), 120);
        });
      }
    };
    window.addEventListener("tour:account-menu", handler as any);
    return () => window.removeEventListener("tour:account-menu", handler as any);
  }, []);

  const setAndPersistBrand = (b: Brand) => {
    setBrand(b);
    localStorage.setItem("brand-accent", b);
    setCookie("brand-accent", b);
    applyBrand(b);
  };

  const toggleScheme = () => {
    const next = !isDark;
    setIsDark(next);
    const v = next ? "dark" : "light";
    localStorage.setItem("color-scheme", v);
    setCookie("color-scheme", v);
    applyScheme(next);
  };

  const chooseLanguage = (code: (typeof LANGS)[number]["code"]) => {
    setLang(code as any);
    setCookie("lang", code);
    setLangOpen(false);
  };

  return (
    <div className="space-y-2">
      <FreeTrialCard data-tour="sidebar.free-trial" />

      <div className="pt-0">
        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="h-[60%] w-full justify-between border-border bg-card hover:bg-accent">
              <div className="flex items-center gap-2">
                {user?.avatar ? (
                  <Image src={user.avatar} alt={user.full_name} width={24} height={24} className="rounded-full object-cover" />
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-semibold text-foreground/70 bg-muted">
                    {user?.full_name?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
                <span className="truncate text-sm font-medium text-muted-foreground">
                  {user?.email || "user@example.com"}
                </span>
              </div>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-64 ml-4">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{user?.full_name}</span>
                <span className="text-xs text-muted-foreground">{user?.email}</span>
              </div>
            </DropdownMenuLabel>

            <div className="space-y-2 px-3 pb-2">
              <div className="text-xs font-medium text-muted-foreground">{t("footer.appearance")}</div>
              <button onClick={toggleScheme} className="flex w-full items-center justify-between rounded-md border border-border bg-card px-3 py-2 text-sm transition-colors hover:bg-accent" data-tour="sidebar.theme-switch">
                <span className="flex items-center gap-2">
                  {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                  {isDark ? t("footer.dark") : t("footer.light")}
                </span>
                <span className="inline-flex h-5 w-10 items-center rounded-full border border-border bg-muted p-0.5">
                  <span className="h-4 w-4 rounded-full transition-transform" style={{ background: "var(--brand)", transform: `translateX(${isDark ? "20px" : "0px"})` }} />
                </span>
              </button>

              <div className="text-xs font-medium text-muted-foreground">{t("footer.language")}</div>
              <button onClick={() => setLangOpen(true)} className="flex w-full items-center justify-between rounded-md border border-border bg-card px-3 py-2 text-sm transition-colors hover:bg-accent" data-tour="sidebar.lang">
                <span className="flex items-center gap-2">
                  <Image src={`https://flagcdn.com/w20/${currentLang.flag}.png`} alt={currentLang.code} width={16} height={12} className="rounded-[2px]" />
                  {currentLang.label}
                </span>
                <span className="text-xs text-muted-foreground uppercase">{currentLang.code}</span>
              </button>
            </div>

            <DropdownMenuSeparator className="mx-2" />

            <DropdownMenuItem
              onClick={() => logout.mutate()}
              disabled={logout.isPending}
              className="m-2 flex cursor-pointer items-center gap-2 p-2 text-muted-foreground"
              data-tour="sidebar.logout"
            >
              <LogOut className="h-4 w-4" />
              {logout.isPending ? t("footer.logging_out") : t("footer.logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="mt-3 flex items-center justify-between px-3 text-sm text-muted-foreground">
          <button className="flex cursor-pointer items-center gap-1 font-medium transition hover:text-foreground" onClick={() => startNextStep("sidebar")}>
            <HelpCircle className="h-4 w-4" />
            {t("footer.help")}
          </button>
          <Separator orientation="vertical" className="mx-2 h-4 w-[1px] bg-border" />
          <button className="flex cursor-pointer items-center gap-1 font-medium transition hover:text-foreground" data-tour="sidebar.updates">
            <Bell className="h-4 w-4" />
            {t("footer.updates")}
          </button>
        </div>
      </div>

      <Dialog open={langOpen} onOpenChange={setLangOpen}>
        <DialogContent className="max-w-md rounded-xl p-0">
          <DialogHeader className="px-4 pt-4">
            <DialogTitle>{t("lang.modal_title")}</DialogTitle>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-auto px-2 pb-3">
            <ul className="space-y-1">
              {LANGS.map((l) => {
                const selected = l.code === lang;
                return (
                  <li key={l.code}>
                    <button onClick={() => chooseLanguage(l.code)} className="flex w-full items-center justify-between rounded-md px-3 py-2 hover:bg-accent">
                      <span className="flex items-center gap-3">
                        <Image src={`https://flagcdn.com/w20/${l.flag}.png`} alt={l.code} width={20} height={14} className="rounded-[2px]" />
                        <span className="text-sm">{l.label}</span>
                      </span>
                      {selected && <Check className="h-4 w-4 text-[var(--brand)]" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
