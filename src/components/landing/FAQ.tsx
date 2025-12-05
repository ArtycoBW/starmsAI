"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How quickly can I set up an AI agent?",
    answer:
      "Most businesses are live within 48 hours. Choose a template, upload your knowledge base, connect your channels, and you're ready to go. No coding required.",
  },
  {
    question: "Which languages does STARMS AI support?",
    answer:
      "Our AI agents support 50+ languages including English, Russian, Turkish, Spanish, French, German, and many more. The agent can switch languages mid-conversation based on the customer's preference.",
  },
  {
    question: "Can I integrate with my existing tools?",
    answer:
      "Yes! We offer API integrations with popular CRM systems, booking platforms, payment processors, and communication tools. Our team can help set up custom integrations for your specific needs.",
  },
  {
    question: "What happens if the AI can't answer a question?",
    answer:
      "The AI will gracefully transfer the conversation to a human agent when needed. You can set custom rules for escalation, and all conversations are logged for training and improvement.",
  },
  {
    question: "How is pricing calculated?",
    answer:
      "We charge based on actual usage - minutes for voice calls and message count for chat. No hidden fees, no complicated credit systems. You only pay for what you use, with transparent pricing tiers.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. All data is encrypted in transit and at rest. We're GDPR compliant and follow industry-standard security practices. Your business data and customer information are never shared with third parties.",
  },
]

const FAQ = () => {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0a1a] via-[#07061a] to-[#020014]" />
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_10%,rgba(99,102,241,0.08),transparent_70%)]" />
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              FAQs
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about STARMS AI
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border-2 border-border/70 rounded-2xl px-6 bg-card/20 backdrop-blur-sm hover:border-primary/60 transition-all duration-300"
                >
                  <AccordionTrigger className="text-xl font-semibold py-6 [&[data-state=open]>svg]:rotate-180 transition-all duration-300 ease-in-out">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-lg text-muted-foreground pb-6 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#020014] to-transparent" />
    </section>
  )
}

export default FAQ
