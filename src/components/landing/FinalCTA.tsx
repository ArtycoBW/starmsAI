"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "../ui/button";
import { MessageCircle, Calendar } from "lucide-react";
import { useRef } from "react";

type FinalStar = {
  size: number;
  leftPct: string;
  topPct: string;
  duration: number;
  delay: number;
};

type Particle = {
  leftPct: string;
  topPct: string;
  duration: number;
  delay: number;
};

const prng = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const q = (n: number, p = 2) => Number(n.toFixed(p));
const qpct = (n: number, p = 2) => `${q(n, p)}%`;

const FINAL_STARS: FinalStar[] = Array.from({ length: 90 }, (_, i) => {
  const size = q(1 + prng(i + 1) * 2, 2);
  const leftPct = qpct(prng(i + 11) * 100, 2);
  const topPct = qpct(prng(i + 21) * 100, 2);
  const duration = q(3.8 + prng(i + 31) * 4.5, 2);
  const delay = q(prng(i + 41) * 3, 2);
  return { size, leftPct, topPct, duration, delay };
});

const FINAL_PARTICLES: Particle[] = Array.from({ length: 22 }, (_, i) => {
  const leftPct = qpct(prng(i + 51) * 100, 2);
  const topPct = qpct(prng(i + 61) * 100, 2);
  const duration = q(3.5 + prng(i + 71) * 3.5, 2);
  const delay = q(prng(i + 81) * 3, 2);
  return { leftPct, topPct, duration, delay };
});

const FinalCTA = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.93]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.9]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#020014] via-[#050322] to-[#020014]"
    >
      <motion.div style={{ y: yBackground }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[#020014]" />

        {FINAL_STARS.map((star, i) => (
          <motion.div
            key={`final-star-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              width: star.size,
              height: star.size,
              left: star.leftPct,
              top: star.topPct,
            }}
            animate={{ opacity: [0.2, 0.9, 0.2], scale: [1, 1.5, 1] }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        <motion.div
          className="absolute w-96 h-96 rounded-full bg-primary/30 blur-3xl"
          style={{ left: "16%", top: "32%" }}
          animate={{ scale: [1, 1.18, 1], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute w-96 h-96 rounded-full bg-accent/30 blur-3xl"
          style={{ right: "14%", bottom: "22%" }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
      </motion.div>

      <motion.div style={{ scale, opacity }} className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight">
            Ready to give your business an{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              AI teammate?
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Book a 20-minute demo to see how an AI agent can answer your calls and messages — starting this week.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-6 justify-center pt-8"
          >
            <Button size="lg" className="text-lg px-10 py-7 bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/50 group">
              <Calendar className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
              Get a demo
            </Button>

            <Button size="lg" variant="outline" className="text-lg px-10 py-7 border-2 border-primary text-primary hover:bg-primary/10 group">
              <MessageCircle className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
              Talk to us on WhatsApp
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-muted-foreground text-lg pt-6"
          >
            Available 24/7
          </motion.p>
        </motion.div>

        <div className="absolute inset-0 pointer-events-none">
          {FINAL_PARTICLES.map((p, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 rounded-full bg-primary/60"
              style={{ left: p.leftPct, top: p.topPct }}
              animate={{ y: [0, -80, 0], opacity: [0, 1, 0] }}
              transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
            />
          ))}
        </div>
      </motion.div>

      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-[#020014]/40 to-transparent pointer-events-none" />
    </section>
  );
};

export default FinalCTA;
