'use client'

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const PlanComparison = () => {
  const plans = [
    {
      name: "Kickstart",
      popular: false,
    },
    {
      name: "Lite",
      popular: true,
    },
    {
      name: "Unlimited",
      popular: false,
    },
  ];

  const features = [
    {
      category: "Usage & Limits",
      items: [
        {
          name: "Included Voice Minutes",
          kickstart: "100 minutes/month",
          lite: "300 minutes/month",
          unlimited: "600 minutes/month",
        },
        {
          name: "Additional Minute Rate",
          kickstart: "Starting at $0.09/minute",
          lite: "Starting at $0.09/minute",
          unlimited: "Starting at $0.09/minute",
        },
        {
          name: "Included Knowledge Packs",
          kickstart: "0",
          lite: "1",
          unlimited: "2",
        },
        {
          name: "Sub-Accounts",
          kickstart: "1",
          lite: "3",
          unlimited: "Unlimited",
        },
        {
          name: "Local Phone Numbers",
          kickstart: "1 (per account)",
          lite: "3 (1 per account)",
          unlimited: "Unlimited (1 per sub-account)",
        },
      ],
    },
    {
      category: "Voice Agents",
      items: [
        {
          name: "Inbound Voice Agents",
          kickstart: true,
          lite: true,
          unlimited: true,
        },
        {
          name: "Outbound Voice Agents",
          kickstart: true,
          lite: true,
          unlimited: true,
        },
      ],
    },
    {
      category: "Features",
      items: [
        {
          name: "Web Widget",
          kickstart: false,
          lite: true,
          unlimited: true,
        },
        {
          name: "GHL Native Integration",
          kickstart: true,
          lite: true,
          unlimited: true,
        },
        {
          name: "Google Calendar Integration",
          kickstart: true,
          lite: true,
          unlimited: true,
        },
        {
          name: "Make.com Integration",
          kickstart: true,
          lite: true,
          unlimited: true,
        },
        {
          name: "White Label Branding",
          kickstart: "Available as Add-on",
          lite: "Available as Add-on",
          unlimited: "Available as Add-on",
        },
      ],
    },
    {
      category: "Support & Community",
      items: [
        {
          name: "Community Access",
          kickstart: true,
          lite: true,
          unlimited: true,
        },
      ],
    },
  ];

  const renderCell = (value: string | boolean) => {
    if (typeof value === "boolean") {
      return value ? (
        <Check className="w-5 h-5 text-primary mx-auto" />
      ) : (
        <X className="w-5 h-5 text-muted-foreground/30 mx-auto" />
      );
    }
    return <span className="text-sm text-muted-foreground">{value}</span>;
  };

  return (
  <section className="relative py-32 px-4 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-[#020014] via-[#050322] to-[#020014]" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Compare{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              Plans
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Compare Voice AI plans and choose what fits your business
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className=""
        >
          <div className="min-w-[800px] border-2 border-border rounded-3xl bg-card/30 backdrop-blur-sm">
            <div className="grid grid-cols-4 border-b-2 border-border bg-gradient-to-r from-cosmic-dark to-card">
              <div className="p-6 font-bold text-lg">Features</div>
              {plans.map((plan, i) => (
                <div key={i} className="p-6 text-center border-l-2 border-border relative">
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-primary to-accent rounded-full text-xs font-semibold">
                      Most popular
                    </div>
                  )}
                  <div className="font-bold text-xl mt-2">{plan.name}</div>
                </div>
              ))}
            </div>

            {/* Features */}
            {features.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                {/* Category header */}
                <div className="grid grid-cols-4 bg-muted/30">
                  <div className="p-4 font-bold text-base col-span-4 border-t-2 border-border">
                    {section.category}
                  </div>
                </div>

                {/* Category items */}
                {section.items.map((item, itemIdx) => (
                  <motion.div
                    key={itemIdx}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: itemIdx * 0.05 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-4 border-t border-border/50 hover:bg-primary/5 transition-all duration-300 ease-in-out"
                  >
                    <div className="p-4 font-medium text-sm">{item.name}</div>
                    <div className="p-4 text-center border-l border-border/50">
                      {renderCell(item.kickstart)}
                    </div>
                    <div className="p-4 text-center border-l border-border/50 bg-primary/5">
                      {renderCell(item.lite)}
                    </div>
                    <div className="p-4 text-center border-l border-border/50">
                      {renderCell(item.unlimited)}
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PlanComparison;
