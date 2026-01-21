"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Download,
  Smartphone,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { howItWorks } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Download,
  Smartphone,
  Sparkles,
  Stethoscope,
};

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

export function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="relative py-28 lg:py-36 bg-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block text-sm font-semibold text-primary mb-4 tracking-wide uppercase">
            How It Works
          </span>
          <h2 className="font-[family-name:var(--font-outfit)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-text tracking-tight">
            Get started in{" "}
            <span className="gradient-text">four simple steps</span>
          </h2>
          <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto">
            From download to your first AI health insight, getting started with
            Vitalyze takes less than 5 minutes.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Connection line - desktop only */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2 z-0" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {howItWorks.map((step, index) => {
              const Icon = iconMap[step.icon];

              return (
                <motion.div
                  key={step.step}
                  variants={itemVariants}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Step number badge */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full z-20 shadow-lg shadow-primary/30">
                    Step {step.step}
                  </div>

                  {/* Icon container */}
                  <div className="relative z-10 mb-6">
                    {/* Background glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Icon box */}
                    <div className="relative h-24 w-24 bg-white rounded-3xl border-2 border-border flex items-center justify-center shadow-lg group-hover:border-primary/30 group-hover:shadow-xl transition-all">
                      <Icon
                        className="h-10 w-10 text-text group-hover:text-primary transition-colors"
                        strokeWidth={1.5}
                      />
                    </div>

                    {/* Connecting dot */}
                    {index < howItWorks.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-[calc(50%+12px)] w-6 h-6 bg-white border-2 border-border rounded-full z-20" />
                    )}
                  </div>

                  {/* Content */}
                  <h3 className="font-[family-name:var(--font-outfit)] text-xl font-semibold text-text mb-3">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mt-16"
        >
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-white hover:bg-primary-dark transition-all shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            <Download className="h-5 w-5" />
            Download Now — It&apos;s Free
          </a>
        </motion.div>
      </div>
    </section>
  );
}
