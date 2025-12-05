"use client";

import { useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { NextStepProvider, NextStep, useNextStep } from "nextstepjs";
import type { CardComponentProps, Step, Tour as TourType, NextStepProps } from "nextstepjs";
import {
  Sparkles,
  PanelsTopLeft,
  Building2,
  Users,
  Book,
  Phone,
  History,
  CreditCard,
  Settings,
  Palette,
  Languages,
  Bell,
} from "lucide-react";

function Card({ step, currentStep, totalSteps, nextStep, prevStep, skipTour, arrow }: CardComponentProps) {
  return (
    <div className="relative w-[360px] rounded-xl border border-border bg-card text-foreground shadow-lg">
      {arrow}
      <div className="flex items-center gap-3 border-b border-border p-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: "var(--brand)", color: "var(--brand-foreground)" }}>
          {typeof step.icon === "string" ? <Sparkles className="h-5 w-5" /> : step.icon || <Sparkles className="h-5 w-5" />}
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">{step.title}</div>
          <div className="text-[11px] text-muted-foreground">{currentStep + 1} / {totalSteps}</div>
        </div>
      </div>
      <div className="p-3 text-sm text-muted-foreground">{step.content}</div>
      <div className="flex items-center justify-between gap-2 border-t border-border p-3">
        <button onClick={skipTour} className="rounded-md border border-border bg-background px-3 py-1.5 text-sm hover:bg-accent">Пропустить</button>
        <div className="flex items-center gap-2">
          <button onClick={prevStep} className="rounded-md border border-border bg-background px-3 py-1.5 text-sm hover:bg-accent">Назад</button>
          <button onClick={nextStep} className="rounded-md px-3 py-1.5 text-sm" style={{ background: "var(--brand)", color: "var(--brand-foreground)" }}>Далее</button>
        </div>
      </div>
    </div>
  );
}

function RecalcOnSignal() {
  const { setCurrentStep, currentStep } = useNextStep();
  useEffect(() => {
    const h = () => setCurrentStep(currentStep, 50);
    window.addEventListener("tour:recalc", h);
    return () => window.removeEventListener("tour:recalc", h);
  }, [setCurrentStep, currentStep]);
  return null;
}

export default function TourProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const sidebarSteps: Step[] = useMemo(
    () => [
      { icon: <PanelsTopLeft className="h-5 w-5" />, title: "Навигация по интерфейсу", content: "Сайдбар — ваш навигационный центр: пространства, разделы продукта и быстрые действия.", selector: '[data-tour="sidebar.container"]', side: "right", showControls: true, showSkip: true, pointerPadding: -5, pointerRadius: 15 },
      { icon: <Building2 className="h-5 w-5" />, title: "Проект и контекст", content: "Заголовок Starms AI. Отсюда легко вернуться к основным разделам.", selector: '[data-tour="sidebar.brand"]', side: "bottom-left", pointerPadding: 7, pointerRadius: 15 },
      { icon: <Building2 className="h-5 w-5" />, title: "Рабочие пространства", content: "Переключайтесь между командами и создавайте новые воркспейсы.", selector: '[data-tour="sidebar.ws-switcher"]', side: "bottom-left", pointerPadding: 7, pointerRadius: 15 },
      { icon: <Users className="h-5 w-5" />, title: "Сборка: Агенты", content: "Создание голосовых и чат-агентов, пресеты голосов и интеграции.", selector: '[data-tour="sidebar.item.nav.agents"]', side: "right", pointerPadding: 7, pointerRadius: 15 },
      { icon: <Book className="h-5 w-5" />, title: "Сборка: База знаний", content: "Файлы, ссылки и тексты. Синхронизация и поиск фактов для агентов.", selector: '[data-tour="sidebar.item.nav.knowledge_base"]', side: "right", pointerPadding: 7, pointerRadius: 15 },
      { icon: <Phone className="h-5 w-5" />, title: "Деплой: Номера телефонов", content: "Покупка номеров, SIP-транк и никнеймы. Здесь начинается реальная связь.", selector: '[data-tour="sidebar.item.nav.phone_numbers"]', side: "right", pointerPadding: 7, pointerRadius: 15 },
      { icon: <History className="h-5 w-5" />, title: "Мониторинг: История звонков", content: "Записи, транскрипты и фильтры. Основа для улучшения сценариев.", selector: '[data-tour="sidebar.item.nav.call_history"]', side: "right", pointerPadding: 7, pointerRadius: 15 },
      { icon: <CreditCard className="h-5 w-5" />, title: "Система: Биллинг", content: "Счета, пополнение и аналитика затрат.", selector: '[data-tour="sidebar.item.nav.billing"]', side: "right", pointerPadding: 7, pointerRadius: 15 },
      { icon: <Settings className="h-5 w-5" />, title: "Система: Настройки", content: "Лимиты, API-ключи, вебхуки и параметры воркспейса.", selector: '[data-tour="sidebar.item.nav.settings"]', side: "right", pointerPadding: 7, pointerRadius: 15 },
      { icon: <Sparkles className="h-5 w-5" />, title: "Free Trial", content: "Остаток кредита и лимиты параллельных потоков. Наведите курсор для деталей.", selector: '[data-tour="sidebar.free-trial"]', side: "right", pointerPadding: 7, pointerRadius: 15 },
      { icon: <Palette className="h-5 w-5" />, title: "Тема", content: "Переключение светлой/тёмной темы. Акцент бренда сохраняется.", selector: '[data-tour="sidebar.theme-switch"]', side: "right", pointerPadding: 7, pointerRadius: 15 },
      { icon: <Languages className="h-5 w-5" />, title: "Язык интерфейса", content: "Выберите удобную локализацию для команды.", selector: '[data-tour="sidebar.lang"]', side: "right", pointerPadding: 7, pointerRadius: 15 },
      { icon: <Bell className="h-5 w-5" />, title: "Обновления", content: "Новые возможности и изменения API.", selector: '[data-tour="sidebar.updates"]', side: "top-left", showControls: true, pointerPadding: 7, pointerRadius: 15 },
    ],
    [pathname]
  );

  const tours: TourType[] = useMemo(() => [{ tour: "sidebar", steps: sidebarSteps }], [sidebarSteps]);

  const navAdapter: NextStepProps["navigationAdapter"] = () => ({
    push: (href: string) => router.push(href),
    replace: (href: string) => router.replace(href),
    getCurrentPath: () => pathname || "/",
  });

  const onStepChange = (index: number, tourName: string | null) => {
    const t = tours.find((t) => t.tour === tourName);
    const step = t?.steps[index];
    const sel = step?.selector || "";
    const needMenu = /sidebar\.(theme-switch|lang|logout)/.test(sel);
    window.dispatchEvent(new CustomEvent("tour:account-menu", { detail: { open: needMenu } }));
    if (needMenu) {
      requestAnimationFrame(() => {
        setTimeout(() => window.dispatchEvent(new Event("tour:recalc")), 160);
      });
    }
  };

  const closeMenus = () => {
    window.dispatchEvent(new CustomEvent("tour:account-menu", { detail: { open: false } }));
  };

  return (
    <NextStepProvider>
      <NextStep
        steps={tours}
        displayArrow
        clickThroughOverlay={false}
        cardComponent={Card}
        shadowRgb="0,0,0"
        shadowOpacity="0.55"
        navigationAdapter={navAdapter}
        onStart={() => closeMenus()}
        onStepChange={onStepChange}
        onSkip={() => closeMenus()}
        onComplete={() => closeMenus()}
      >
        <RecalcOnSignal />
        {children}
      </NextStep>
    </NextStepProvider>
  );
}
