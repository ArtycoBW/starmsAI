"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Bot, MessageSquare, Phone, Video } from "lucide-react";
import { Button } from "../ui/button";
import { useRef } from "react";

type StarConfig = {
  size: number;
  leftPct: string;
  topPct: string;
  blur: number;
  duration: number;
  delay: number;
};

type AsteroidOrbit = {
  radius: number;
  size: number;
  duration: number;
  reverse: boolean;
  delay: number;
};

const prng = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const q = (n: number, p = 2) => Number(n.toFixed(p));
const qpct = (n: number, p = 2) => `${q(n, p)}%`;

const STAR_COUNT = 380;

const stars: StarConfig[] = Array.from({ length: STAR_COUNT }, (_, i) => {
  const size = q(0.6 + prng(i + 1) * 1.4, 2);
  const leftPct = qpct(prng(i + 11) * 120, 2);
  const topPct = qpct(prng(i + 21) * 100, 2);
  const blur = q(2 + prng(i + 31) * 4, 2);
  const duration = q(4.5 + prng(i + 41) * 6, 2);
  const delay = q(prng(i + 51) * 4, 2);
  return { size, leftPct, topPct, blur, duration, delay };
});

const asteroidOrbits: AsteroidOrbit[] = Array.from({ length: 8 }, (_, i) => {
  const base = i + 1;
  const radius = Math.round(230 + i * 34);
  const size = q(2.4 + prng(base * 7.3) * 2.6, 2);
  const duration = Math.round(16 + i * 4);
  const reverse = i % 2 === 1;
  const delay = q(prng(base * 9.1) * 2.5, 2);
  return { radius, size, duration, reverse, delay };
});

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const x = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.35]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.9]);

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden bg-[#020014]">
      <motion.div style={{ y, x }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#020014]" />

        <div className="absolute inset-0">
          {stars.map((star, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute rounded-full bg-white"
              style={{
                width: star.size,
                height: star.size,
                left: star.leftPct,
                top: star.topPct,
                boxShadow: `0 0 ${star.blur}px rgba(255,255,255,0.7)`,
              }}
              animate={{ opacity: [0.25, 1, 0.25], scale: [1, 1.4, 1] }}
              transition={{
                duration: star.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: star.delay,
              }}
            />
          ))}
        </div>

        {asteroidOrbits.map((orbit, i) => (
          <motion.div
            key={`asteroid-orbit-${i}`}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: orbit.radius, height: orbit.radius }}
            animate={{ rotate: orbit.reverse ? -360 : 360 }}
            transition={{
              duration: orbit.duration,
              repeat: Infinity,
              ease: "linear",
              delay: orbit.delay,
            }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div
                className="rounded-full bg-gray-300/40"
                style={{
                  width: orbit.size,
                  height: orbit.size,
                  boxShadow: "0 0 6px rgba(148,163,184,0.45)",
                }}
              />
            </div>
          </motion.div>
        ))}

        {[0, 1, 2].map((i) => (
          <motion.div
            key={`shooting-${i}`}
            className="absolute h-px w-32 bg-gradient-to-r from-transparent via-white to-transparent"
            initial={{ x: "110vw", y: -80, opacity: 0 }}
            animate={{ x: ["110vw", "-20vw"], y: ["-80px", "70vh"], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 10 + i * 4, ease: "linear", delay: i * 2 }}
          />
        ))}
      </motion.div>

      <motion.div style={{ opacity, scale }} className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pt-20">
        <div className="text-center">
          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          >
            AI voice & chat agents
          </motion.h1>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
          >
            that speak your clients&rsquo; language
          </motion.h2>

          <motion.p
            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
          >
            STARMS AI helps clinics, beauty studios, and small businesses answer every call, message, and DM — with multilingual AI agents that work 24/7.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center mb-6"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }}
          >
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50">
              Get a demo
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
              Try for free
            </Button>
          </motion.div>

          <motion.p
            className="text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55, ease: "easeOut" }}
          >
            Phone, WhatsApp, Instagram, Telegram, website chat — one AI brain for all channels.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl w-full"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
        >
          {[
            { Icon: Phone, label: "Voice Calls" },
            { Icon: MessageSquare, label: "Live Chat" },
            { Icon: Bot, label: "AI Agents" },
            { Icon: Video, label: "Media Studio" },
          ].map(({ Icon, label }, i) => (
            <motion.div
              key={label}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border hover:border-primary/60 transition-all duration-300 group"
              whileHover={{ scale: 1.06, y: -4 }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 240, damping: 18 }}
            >
              <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <span className="text-sm font-medium">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#020014] to-transparent z-10" />
    </div>
  );
};

export default Hero;
