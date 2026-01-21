"use client";

import { motion } from "framer-motion";
import { Apple, Play, Star, Heart, Zap, TrendingUp } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export function Hero() {
  return (
    <section className="relative min-h-screen pt-20 overflow-hidden animated-gradient">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Column */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-8">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-secondary" />
              </span>
              <span className="text-sm font-medium text-text-secondary bg-white/60 backdrop-blur-sm px-4 py-1.5 rounded-full border border-border">
                AI-Powered Health Platform
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="font-[family-name:var(--font-outfit)] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight text-text leading-[1.1]"
            >
              Your health,{" "}
              <span className="gradient-text">intelligently</span>{" "}
              understood.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="mt-6 text-lg lg:text-xl text-text-secondary max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Experience the future of personal healthcare. AI-powered insights,
              seamless video consultations, and intelligent health tracking—all
              in one beautiful app.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-text px-7 py-4 text-base font-semibold text-white hover:bg-text/90 transition-all shadow-xl shadow-text/20 hover:shadow-2xl hover:shadow-text/30 hover:-translate-y-0.5"
              >
                <Apple className="h-5 w-5" />
                Download for iOS
              </a>
              <a
                href="#"
                className="group inline-flex items-center justify-center gap-3 rounded-full border-2 border-border bg-white/60 backdrop-blur-sm px-7 py-4 text-base font-semibold text-text hover:border-text/20 hover:bg-white transition-all hover:-translate-y-0.5"
              >
                <Play className="h-5 w-5" fill="currentColor" />
                Get on Android
              </a>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              variants={fadeInUp}
              className="mt-12 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6"
            >
              {/* Avatar Stack */}
              <div className="flex -space-x-3">
                {[
                  "bg-gradient-to-br from-rose-400 to-rose-600",
                  "bg-gradient-to-br from-amber-400 to-amber-600",
                  "bg-gradient-to-br from-emerald-400 to-emerald-600",
                  "bg-gradient-to-br from-blue-400 to-blue-600",
                  "bg-gradient-to-br from-violet-400 to-violet-600",
                ].map((gradient, i) => (
                  <div
                    key={i}
                    className={`relative h-10 w-10 rounded-full ${gradient} ring-2 ring-white flex items-center justify-center text-white text-xs font-bold shadow-lg`}
                  >
                    {["SM", "JC", "MR", "AK", "LT"][i]}
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-center sm:items-start">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 text-amber-400"
                      fill="currentColor"
                    />
                  ))}
                  <span className="ml-2 text-sm font-semibold text-text">4.9</span>
                </div>
                <p className="text-sm text-text-secondary">
                  <span className="font-semibold text-text">500K+</span> users trust Vitalyze
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Phone Mockup Column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            {/* Phone Frame */}
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 rounded-[3rem] blur-3xl scale-110" />

              {/* Phone */}
              <div className="relative float bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-2xl shadow-black/30">
                {/* Screen */}
                <div className="relative w-[280px] sm:w-[300px] h-[580px] sm:h-[620px] bg-gradient-to-b from-primary-light via-white to-white rounded-[2.5rem] overflow-hidden">
                  {/* Dynamic Island */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-10" />

                  {/* App UI */}
                  <div className="absolute inset-0 pt-16 px-5 pb-8">
                    {/* Status Bar */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-medium text-text-secondary">9:41</span>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-2 bg-text rounded-sm" />
                      </div>
                    </div>

                    {/* Welcome */}
                    <div className="mb-6">
                      <p className="text-sm text-text-secondary">Good morning</p>
                      <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-semibold text-text">Sarah</h2>
                    </div>

                    {/* Health Score Card */}
                    <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-5 mb-4 text-white shadow-lg shadow-primary/30">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm text-white/80 mb-1">Health Score</p>
                          <p className="text-4xl font-bold">92</p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
                          <TrendingUp className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      <p className="text-sm text-white/80 mt-3">↑ 5 points from last week</p>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
                        <Heart className="h-5 w-5 text-rose mb-2" />
                        <p className="text-2xl font-semibold text-text">72</p>
                        <p className="text-xs text-text-secondary">BPM</p>
                      </div>
                      <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
                        <Zap className="h-5 w-5 text-warning mb-2" />
                        <p className="text-2xl font-semibold text-text">8.2K</p>
                        <p className="text-xs text-text-secondary">Steps</p>
                      </div>
                    </div>

                    {/* Upcoming */}
                    <div className="mt-4 bg-white rounded-xl p-4 shadow-sm border border-border">
                      <p className="text-xs text-text-secondary mb-2">Upcoming</p>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center">
                          <span className="text-lg">👨‍⚕️</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-text">Dr. Chen</p>
                          <p className="text-xs text-text-secondary">Video call • 2:00 PM</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -left-8 sm:-left-16 top-1/4 float-delayed"
              >
                <div className="glass rounded-2xl p-4 shadow-xl border border-white/50">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center">
                      <Heart className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-text-secondary">Heart Rate</p>
                      <p className="text-lg font-semibold text-text">72 BPM</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -right-4 sm:-right-12 bottom-1/3 float-delayed-2"
              >
                <div className="glass rounded-2xl p-4 shadow-xl border border-white/50">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Zap className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-text-secondary">Energy</p>
                      <p className="text-lg font-semibold text-text">High</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
