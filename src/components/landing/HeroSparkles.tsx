"use client";

import { Bot, MessageSquare, Phone, Share2, Zap, Clapperboard } from "lucide-react";
import { motion } from "motion/react";
import { LayoutTextFlip } from "../ui/layout-text-flip";
import { SparklesCore } from "../ui/sparkles";
import Link from "next/link";
import { useI18n } from "@/i18n";

export default function HeroSparkles() {
  const { t } = useI18n();

  const features = [
    {
      Icon: Phone,
      title: t("hero.features.voice.title"),
      description: t("hero.features.voice.desc"),
    },
    {
      Icon: MessageSquare,
      title: t("hero.features.chat.title"),
      description: t("hero.features.chat.desc"),
    },
    {
      Icon: Share2,
      title: t("hero.features.social.title"),
      description: t("hero.features.social.desc"),
    },
    {
      Icon: Clapperboard,
      title: t("hero.features.video.title"),
      description: t("hero.features.video.desc"),
    },
  ];

  const stats = [
    {
      value: t("hero.stats.agents.value"),
      label: t("hero.stats.agents.label"),
    },
    {
      value: t("hero.stats.uptime.value"),
      label: t("hero.stats.uptime.label"),
    },
    {
      value: t("hero.stats.accuracy.value"),
      label: t("hero.stats.accuracy.label"),
    },
    {
      value: t("hero.stats.conversion.value"),
      label: t("hero.stats.conversion.label"),
    },
  ];

  const flipWords = [
    t("hero.flip.word_sales"),
    t("hero.flip.word_support"),
    t("hero.flip.word_marketing"),
    t("hero.flip.word_hr"),
    t("hero.flip.word_consulting"),
    t("hero.flip.word_booking"),
  ];

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden bg-[var(--hero-bg)]">
      <div className="absolute inset-0">
        <SparklesCore
          background="transparent"
          minSize={0.2}
          maxSize={2}
          particleDensity={400}
          className="h-full w-full"
          particleColor="var(--hero-particle)"
        />
      </div>

      <div className="absolute inset-0 opacity-50">
        <SparklesCore
          background="transparent"
          minSize={0.1}
          maxSize={1}
          particleDensity={300}
          speed={2}
          className="h-full w-full"
          particleColor="var(--hero-glow-secondary)"
        />
      </div>

      <div className="absolute inset-0 opacity-30">
        <SparklesCore
          background="transparent"
          minSize={0.5}
          maxSize={2.5}
          particleDensity={150}
          speed={1}
          className="h-full w-full"
          particleColor="var(--hero-glow-primary)"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
          style={{
            borderColor: "var(--hero-card-border)",
            backgroundColor: "var(--hero-card-bg)",
            color: "var(--hero-muted)",
          }}
        >
          <Zap
            className="h-4 w-4"
            style={{ color: "var(--hero-glow-primary)" }}
          />
          <span>{t("hero.ribbon")}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-4xl font-bold sm:text-6xl md:text-5xl lg:text-6xl"
          style={{ color: "var(--hero-fg)" }}
        >
          STARMS AI
        </motion.h1>

        <div className="relative mt-4 h-10 w-[min(90vw,40rem)]">
          <div
            className="absolute inset-x-20 top-0 h-[2px] w-3/4 blur-sm"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--hero-glow-primary), transparent)",
            }}
          />
          <div
            className="absolute inset-x-20 top-0 h-px w-3/4"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--hero-glow-primary), transparent)",
            }}
          />
          <div
            className="absolute inset-x-60 top-0 h-[5px] w-1/4 blur-sm"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--hero-glow-secondary), transparent)",
            }}
          />
          <div
            className="absolute inset-x-60 top-0 h-px w-1/4"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--hero-glow-secondary), transparent)",
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-4"
        >
          <LayoutTextFlip text={t("hero.flip.prefix")} words={flipWords} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <Link
            href="/login"
            className="group relative overflow-hidden rounded-full px-8 py-3 font-semibold text-white transition-all hover:scale-105"
            style={{ backgroundColor: "var(--hero-glow-primary)" }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <Bot className="h-5 w-5" />
              {t("hero.cta.create")}
            </span>
            <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
          <button
            className="rounded-full border px-8 py-3 font-semibold transition-all hover:scale-105"
            style={{
              borderColor: "var(--hero-card-border)",
              backgroundColor: "var(--hero-card-bg)",
              color: "var(--hero-fg)",
            }}
          >
            {t("hero.cta.demo")}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-12"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
              className="text-center"
            >
              <div
                className="text-3xl font-bold sm:text-4xl"
                style={{ color: "var(--hero-glow-primary)" }}
              >
                {stat.value}
              </div>
              <div
                className="mt-1 text-sm"
                style={{ color: "var(--hero-muted)" }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-20 grid w-full max-w-4xl grid-cols-1 gap-4 px-4 sm:grid-cols-4"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border p-6 backdrop-blur-sm transition-all hover:scale-[1.02]"
              style={{
                borderColor: "var(--hero-card-border)",
                backgroundColor: "var(--hero-card-bg)",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-10"
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, var(--hero-glow-primary), transparent 70%)",
                }}
              />
              <div className="relative z-10">
                <div
                  className="mb-4 inline-flex items-center justify-center rounded-xl p-3"
                  style={{
                    backgroundColor: "rgba(99, 102, 241, 0.2)",
                  }}
                >
                  <feature.Icon
                    className="h-6 w-6"
                    style={{ color: "var(--hero-glow-primary)" }}
                    strokeWidth={2}
                  />
                </div>
                <h3
                  className="mb-2 text-lg font-semibold"
                  style={{ color: "var(--hero-card-fg)" }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "var(--hero-muted)" }}
                >
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {[...Array(150)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                backgroundColor:
                  i % 3 === 0
                    ? "var(--hero-glow-primary)"
                    : i % 3 === 1
                    ? "var(--hero-glow-secondary)"
                    : "var(--hero-particle)",
                width: `${3 + (i % 4) * 2}px`,
                height: `${3 + (i % 4) * 2}px`,
                left: `${5 + i * 4.5}%`,
                top: `${10 + (i % 7) * 12}%`,
                filter: "blur(1px)",
              }}
              animate={{
                y: [0, -50 - i * 3, 0],
                x: [0, i % 2 === 0 ? 20 : -20, 0],
                opacity: [0.15, 0.6, 0.15],
                scale: [1, 1.4, 1],
              }}
              transition={{
                duration: 5 + i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
            />
          ))}
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40"
        style={{
          background:
            "linear-gradient(to top, var(--hero-bg), transparent)",
        }}
      />
    </section>
  );
}
