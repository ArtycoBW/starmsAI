/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";

const companies = [
  {
    name: "Stripe",
    logo: "https://logo.clearbit.com/stripe.com"
  },
  {
    name: "HubSpot",
    logo: "https://logo.clearbit.com/hubspot.com"
  },
  {
    name: "Shopify",
    logo: "https://logo.clearbit.com/shopify.com"
  },
  {
    name: "Twilio",
    logo: "https://logo.clearbit.com/twilio.com"
  },
  {
    name: "Intercom",
    logo: "https://logo.clearbit.com/intercom.com"
  },
  {
    name: "Zendesk",
    logo: "https://logo.clearbit.com/zendesk.com"
  },
  {
    name: "Calendly",
    logo: "https://logo.clearbit.com/calendly.com"
  },
  {
    name: "Notion",
    logo: "https://logo.clearbit.com/notion.so"
  }
];

const TrustedBy = () => {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020014] via-[#0f0b2e] to-background" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Trusted by{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              innovative businesses worldwide
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join companies that are transforming their customer communication with STARMS AI
          </p>
        </motion.div>

        <div>
          <motion.div
            className="flex gap-8 mb-8"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {[...companies, ...companies, ...companies].map((company, index) => (
              <motion.div
                key={`${company.name}-${index}`}
                className="flex-shrink-0 w-72 h-48 rounded-2xl bg-card/40 backdrop-blur-md border border-border flex flex-col items-center justify-center gap-3 group hover:border-primary/60 transition-all duration-300"
                whileHover={{ scale: 1.06 }}
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-card flex items-center justify-center">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-md text-muted-foreground group-hover:text-foreground transition-colors">
                  {company.name}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
