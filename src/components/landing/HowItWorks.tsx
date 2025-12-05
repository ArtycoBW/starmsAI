'use client'

import { motion, useScroll, useTransform } from "framer-motion";
import { FileText, Brain, Link2 } from "lucide-react";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Choose your scenario",
    description: "Select a template: receptionist, booking manager, FAQ bot, sales assistant.",
  },
  {
    number: "02",
    icon: Brain,
    title: "Teach it your business",
    description: "Upload scripts, Q&A, website links, PDFs — we turn it into a knowledge base.",
  },
  {
    number: "03",
    icon: Link2,
    title: "Connect channels",
    description: "Plug in phone number, WhatsApp, Instagram, Telegram, website chat — and go live.",
  },
];

const HowItWorks = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative py-32 px-4 bg-gradient-to-b from-[#050322] via-[#020014] to-[#050322] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            From idea to working AI agent in{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              3 steps
            </span>
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Connection Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-primary via-secondary to-accent"
            />
          </div>

          {/* Steps */}
          <div className="space-y-32">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex items-center gap-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Number Side */}
                <div className="flex-1 flex justify-center md:justify-end">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="text-8xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-primary/30 to-accent/30">
                      {step.number}
                    </div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-20 blur-3xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  </motion.div>
                </div>

                {/* Content Side */}
                <div className="flex-1">
                  <motion.div
                    className="relative p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 group"
                    whileHover={{ scale: 1.03 }}
                  >
                    <div className="flex items-start gap-6">
                      <div className="p-4 rounded-2xl bg-gradient-to-br from-primary to-secondary">
                        <step.icon className="w-8 h-8 text-white" strokeWidth={2} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                        <p className="text-lg text-muted-foreground">{step.description}</p>
                      </div>
                    </div>

                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;