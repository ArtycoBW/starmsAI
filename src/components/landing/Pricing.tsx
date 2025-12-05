'use client'

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Check } from "lucide-react";

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("monthly");

  const plans = [
    {
      name: "Starter",
      price: billingPeriod === "monthly" ? 49 : 470,
      description: "Perfect for small businesses getting started",
      features: [
        "100 voice minutes/month",
        "1 AI voice agent",
        "Basic chat support",
        "WhatsApp integration",
        "Email support",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Professional",
      price: billingPeriod === "monthly" ? 149 : 1430,
      description: "For growing businesses with higher volume",
      features: [
        "500 voice minutes/month",
        "3 AI voice agents",
        "Advanced chat support",
        "All social media integrations",
        "Video generation (basic)",
        "Priority support",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: billingPeriod === "monthly" ? 399 : 3830,
      description: "Unlimited power for large operations",
      features: [
        "Unlimited voice minutes",
        "Unlimited AI agents",
        "All features included",
        "Video & avatar studio",
        "Advanced AI models",
        "Dedicated support",
        "Custom integrations",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
  <section className="relative py-32 px-4 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-[#050322] via-[#0f0b2e] to-[#020014]" />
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
            Choose your{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              perfect plan
            </span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Start with a 14-day free trial. No credit card required.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-2 rounded-full bg-card/50 backdrop-blur-sm border border-border">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-6 py-2 rounded-full transition-all ${
                billingPeriod === "monthly"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("annually")}
              className={`px-6 py-2 rounded-full transition-all ${
                billingPeriod === "annually"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Annually
              <span className={`ml-2 text-xs ${billingPeriod !== "annually" ? "text-accent bg-accent/20" : "text-white bg-accent"} px-2 py-1 rounded-full`}>
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-8 rounded-3xl backdrop-blur-sm border-2 ${
                plan.popular
                  ? "border-primary bg-card/70 scale-105"
                  : "border-border bg-card/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-accent rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}

              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent rounded-3xl blur-xl -z-10" />
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                    ${plan.price}
                  </span>
                  <span className="text-muted-foreground">
                    /{billingPeriod === "monthly" ? "month" : "year"}
                  </span>
                </div>
              </div>

              <Button
                size="lg"
                className={`w-full mb-8 text-white ${
                  plan.popular
                    ? "bg-primary hover:bg-primary/90"
                    : "bg-card border-2 border-border hover:border-primary"
                }`}
              >
                {plan.cta}
              </Button>

              <div className="space-y-4">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-primary/20 mt-0.5">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Buy Bulk{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              Voice AI Minutes
            </span>
          </h3>
          <p className="text-center text-muted-foreground mb-12">
            Scale confidently. The more you buy, the more you save.
          </p>

          <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-transparent backdrop-blur-sm border-2 border-primary/30 overflow-hidden">
            {/* Background glow */}
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left side - features */}
              <div className="flex flex-col justify-center space-y-4">
                {[
                  "No expiration date — use anytime",
                  "Works across phone and web calls",
                  "Pay once, use forever",
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="p-1 rounded-full bg-primary/20">
                      <Check className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Right side - pricing tiers */}
              <div className="space-y-3">
                {[
                  { minutes: "5,000", price: "$800", perMin: "$0.16/min" },
                  { minutes: "10,000", price: "$1,400", perMin: "$0.14/min" },
                  { minutes: "15,000", price: "$1,950", perMin: "$0.13/min" },
                  { minutes: "20,000", price: "$2,200", perMin: "$0.11/min" },
                  { minutes: "50,000", price: "$4,500", perMin: "$0.09/min" },
                ].map((tier, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 ease-in-out"
                  >
                    <div>
                      <p className="font-bold text-lg">{tier.minutes}</p>
                      <p className="text-sm text-muted-foreground">minutes</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-xl text-primary">{tier.price}</p>
                      <p className="text-sm text-muted-foreground">{tier.perMin}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Buy Now
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
