"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { pricingPlans } from "@/lib/constants";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="relative py-28 lg:py-36 bg-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block text-sm font-semibold text-primary mb-4 tracking-wide uppercase">
            Pricing
          </span>
          <h2 className="font-[family-name:var(--font-outfit)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-text tracking-tight">
            Simple, transparent{" "}
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto">
            Start free and upgrade when you&apos;re ready. No hidden fees, no surprises.
            Cancel anytime.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {pricingPlans.map((plan) => (
            <motion.article
              key={plan.id}
              variants={itemVariants}
              className={cn(
                "relative rounded-3xl p-8 flex flex-col",
                plan.popular
                  ? "bg-gray-900 text-white lg:scale-105 shadow-2xl z-10"
                  : "bg-white border border-gray-100 card-lift"
              )}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 bg-gradient-to-r from-primary to-accent px-4 py-1.5 rounded-full shadow-lg">
                    <Sparkles className="h-4 w-4 text-white" />
                    <span className="text-sm font-semibold text-white">Most Popular</span>
                  </div>
                </div>
              )}

              {/* Plan name & price */}
              <div className="mb-6">
                <h3
                  className={cn(
                    "font-[family-name:var(--font-outfit)] text-xl font-semibold mb-2",
                    plan.popular ? "text-white" : "text-text"
                  )}
                >
                  {plan.name}
                </h3>
                <p
                  className={cn(
                    "text-sm mb-4",
                    plan.popular ? "text-gray-400" : "text-text-secondary"
                  )}
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className={cn(
                      "text-4xl font-bold font-[family-name:var(--font-outfit)]",
                      plan.popular ? "text-white" : "text-text"
                    )}
                  >
                    ${plan.price}
                  </span>
                  {plan.price > 0 && (
                    <span
                      className={cn(
                        "text-sm",
                        plan.popular ? "text-gray-400" : "text-text-secondary"
                      )}
                    >
                      /month
                    </span>
                  )}
                </div>
              </div>

              {/* Features */}
              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div
                      className={cn(
                        "mt-0.5 h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0",
                        plan.popular ? "bg-white/10" : "bg-secondary/10"
                      )}
                    >
                      <Check
                        className={cn(
                          "h-3 w-3",
                          plan.popular ? "text-white" : "text-secondary"
                        )}
                        strokeWidth={3}
                      />
                    </div>
                    <span
                      className={cn(
                        "text-sm",
                        plan.popular ? "text-gray-300" : "text-text-secondary"
                      )}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#"
                className={cn(
                  "inline-flex items-center justify-center rounded-full py-3.5 text-base font-semibold transition-all",
                  plan.popular
                    ? "bg-white text-gray-900 hover:bg-gray-100 shadow-lg"
                    : "bg-gray-900 text-white hover:bg-gray-800"
                )}
              >
                {plan.cta}
              </a>
            </motion.article>
          ))}
        </motion.div>

        {/* Money back guarantee */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center text-sm text-text-secondary mt-12"
        >
          🛡️ 30-day money-back guarantee • No credit card required for free tier
        </motion.p>
      </div>
    </section>
  );
}
