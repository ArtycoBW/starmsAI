'use client'

import { motion } from "framer-motion";
import { Phone, MessageSquare, Video } from "lucide-react";

const WhatWeDo = () => {
  const features = [
    {
      Icon: Phone,
      title: "AI voice agents for calls",
      description: "Route calls, answer FAQs, book appointments, confirm and reschedule — without hiring extra staff.",
    },
    {
      Icon: MessageSquare,
      title: "Chatbots for social media & messengers",
      description: "Handle DMs on WhatsApp, Instagram, Telegram and website chat, with consistent answers and lead capture.",
    },
    {
      Icon: Video,
      title: "Video & avatar studio",
      description: "Create explainer videos, welcome messages and FAQ videos with AI avatars — in multiple languages.",
    },
  ];

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020014] via-[#0a0820] to-[#020014]" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            One platform for{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              voice, chat, and video
            </span>
          </h2>
        </motion.div>

        <div className="space-y-24">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`flex flex-col ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } items-center gap-12 md:gap-16`}
            >
              <motion.div
                className="flex-shrink-0 w-40 h-40 rounded-2xl bg-card/50 backdrop-blur-sm border border-border flex items-center justify-center group hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
                whileHover={{ scale: 1.05, rotate: 3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <feature.Icon className="w-16 h-16 text-primary relative z-10" strokeWidth={1.5} />
              </motion.div>

              <div className="flex-1 text-center md:text-left max-w-xl">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  {feature.title}
                </h3>
                <p className="text-lg text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
