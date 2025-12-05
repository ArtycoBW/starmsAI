"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Clinic Director",
    company: "HealthFirst Clinic",
    content:
      "STARMS AI has transformed how we handle patient calls. We never miss an appointment request, even after hours. The multilingual support is a game-changer for our diverse patient base.",
    avatar: "SM",
  },
  {
    name: "Elena Rodriguez",
    role: "Beauty Studio Owner",
    company: "Glow Beauty Studio",
    content:
      "Our Instagram DMs used to be overwhelming. Now the AI handles booking questions and sends reminders automatically. We've seen a 40% increase in confirmed appointments.",
    avatar: "ER",
  },
  {
    name: "Michael Chen",
    role: "Operations Manager",
    company: "TechSupport Plus",
    content:
      "The voice agents sound so natural that clients often don't realize they're talking to AI. It's handling 80% of our routine inquiries, letting our team focus on complex issues.",
    avatar: "MC",
  },
  {
    name: "Anna Kowalski",
    role: "Education Director",
    company: "Language Academy",
    content:
      "We use the AI agents to answer enrollment questions in 5 different languages. It's like having a multilingual receptionist available 24/7.",
    avatar: "AK",
  },
  {
    name: "James Wilson",
    role: "Dental Practice Owner",
    company: "SmileCare Dentistry",
    content:
      "The AI handles appointment confirmations and rescheduling perfectly. Our no-show rate dropped by 60% since we started using STARMS AI.",
    avatar: "JW",
  },
  {
    name: "Sofia Dimitrov",
    role: "Spa Manager",
    company: "Serenity Wellness Spa",
    content:
      "Clients love that they can book treatments via WhatsApp at any time. The AI even suggests add-on services, which has boosted our revenue significantly.",
    avatar: "SD",
  },
]

const Testimonials = () => {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020014] via-[#0a0820] to-[#050322]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            What our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              clients say
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">Real results from real businesses</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-8 rounded-3xl bg-card/50 backdrop-blur-sm border-2 border-border hover:border-primary transition-all duration-300"
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
              <div className="absolute right-4 -top-4 z-20 rounded-full p-2 bg-primary/15 text-primary group-hover:bg-primary/25 transition-colors">
                <Quote className="w-6 h-6" />
              </div>

              <div className="relative z-10">
                <p className="text-base text-muted-foreground mb-6 min-h-[120px]">&rdquo;{t.content}&rdquo;</p>

                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                    <p className="text-xs text-muted-foreground">{t.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
