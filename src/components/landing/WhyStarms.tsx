'use client'

import { motion } from "framer-motion";
import { Globe, Plug, DollarSign } from "lucide-react";

const benefits = [
  {
    icon: Globe,
    title: "Multilingual by design",
    description: "One agent can switch between English, Russian, Turkish and other languages in one conversation.",
  },
  {
    icon: Plug,
    title: "API-first",
    description: "Easy to integrate with your CRM, booking systems and internal tools.",
  },
  {
    icon: DollarSign,
    title: "Transparent pricing",
    description: "Clear plans based on minutes and messages, not black-box credits.",
  },
];

const WhyStarms = () => {
  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-[#050322] to-[#020014] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Why businesses choose{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              STARMS AI
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative h-full p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 overflow-hidden">
                {/* Icon */}
                <motion.div
                  className="inline-flex p-5 rounded-2xl bg-gradient-to-br from-primary to-secondary mb-6"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <benefit.icon className="w-10 h-10 text-white" strokeWidth={2} />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">{benefit.description}</p>

                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyStarms;