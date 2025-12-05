'use client'

import { motion } from "framer-motion";
import { Stethoscope, Sparkles, GraduationCap, Wrench } from "lucide-react";

const audiences = [
  {
    icon: Stethoscope,
    title: "Clinics & dentists",
    description: "Automate reminders, confirmations, intake questions.",
    color: "from-primary to-secondary",
  },
  {
    icon: Sparkles,
    title: "Beauty & aesthetics",
    description: "Manage bookings, promotions and FAQ about procedures.",
    color: "from-secondary to-accent",
  },
  {
    icon: GraduationCap,
    title: "Tutors & online schools",
    description: "Onboard new students, answer program questions.",
    color: "from-accent to-primary",
  },
  {
    icon: Wrench,
    title: "Service businesses",
    description: "Capture every lead from calls and messages, 24/7.",
    color: "from-primary to-accent",
  },
];

const ForWhom = () => {
  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-[#020014] to-[#050322] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Built for{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              real businesses
            </span>
            , not just tech teams
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {audiences.map((audience, index) => (
            <motion.div
              key={audience.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group relative"
            >
              <div className="relative p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 overflow-hidden">
                {/* Hover glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${audience.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${audience.color} mb-6 relative z-10`}>
                  <audience.icon className="w-8 h-8 text-white" strokeWidth={2} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-3 relative z-10">{audience.title}</h3>
                <p className="text-muted-foreground text-lg relative z-10">{audience.description}</p>

                {/* Decorative elements */}
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ForWhom;