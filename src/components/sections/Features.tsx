"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Brain,
  Video,
  Activity,
  Shield,
  Calendar,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { features } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Video,
  Activity,
  Shield,
  Calendar,
  Users,
};

const colorMap: Record<string, { bg: string; text: string; shadow: string }> = {
  primary: {
    bg: "bg-primary/10",
    text: "text-primary",
    shadow: "shadow-primary/20",
  },
  secondary: {
    bg: "bg-secondary/10",
    text: "text-secondary",
    shadow: "shadow-secondary/20",
  },
  accent: {
    bg: "bg-accent/10",
    text: "text-accent",
    shadow: "shadow-accent/20",
  },
  rose: {
    bg: "bg-rose/10",
    text: "text-rose",
    shadow: "shadow-rose/20",
  },
  warning: {
    bg: "bg-warning/10",
    text: "text-warning",
    shadow: "shadow-warning/20",
  },
  cyan: {
    bg: "bg-cyan/10",
    text: "text-cyan",
    shadow: "shadow-cyan/20",
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="relative py-28 lg:py-36 bg-white">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-50" />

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
            Features
          </span>
          <h2 className="font-[family-name:var(--font-outfit)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-text tracking-tight">
            Everything you need for{" "}
            <span className="gradient-text">complete wellness</span>
          </h2>
          <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto">
            Powered by cutting-edge AI and designed with care, Vitalyze brings
            together all the tools you need to take control of your health journey.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => {
            const Icon = iconMap[feature.icon];
            const colors = colorMap[feature.color];

            return (
              <motion.article
                key={feature.id}
                variants={itemVariants}
                className="group relative bg-white rounded-3xl p-8 border border-gray-100 card-lift"
              >
                {/* Icon */}
                <div
                  className={cn(
                    "inline-flex h-14 w-14 items-center justify-center rounded-2xl mb-6 shadow-lg",
                    colors.bg,
                    colors.shadow
                  )}
                >
                  <Icon className={cn("h-7 w-7", colors.text)} strokeWidth={2} />
                </div>

                {/* Content */}
                <h3 className="font-[family-name:var(--font-outfit)] text-xl font-semibold text-text mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover gradient border effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
