
"use client";

import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Check,
  Bug,
  Code2,
} from "lucide-react";

const stats = [
  { value: "5+", label: "Years of Experience" },
  { value: "4", label: "Industry Domains" },
  { value: "80%+", label: "Defect Detection" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32"
    >
      <div className="ambient-glow -right-40 top-20" />
      <div className="ambient-glow -bottom-80 -left-60" />

      <div className="container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">

          {/* Left: Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
              <Sparkles size={15} />
              Senior QA Engineer
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>

            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">
              Hello, I'm
            </p>

            <h1 className="font-['Space_Grotesk'] text-6xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
              Shane
              <br />
              <span className="gradient-text">Adams.</span>
            </h1>

            <h2 className="mt-8 max-w-3xl text-2xl font-semibold leading-snug text-zinc-200 sm:text-3xl">
              Engineering Quality.
              <br />
              <span className="text-violet-400">
                Automating Confidence.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
              I help build reliable digital experiences through strategic
              testing, intelligent automation, API validation, and
              AI-driven quality engineering.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:bg-violet-400"
              >
                Explore My Work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-zinc-200 transition hover:border-violet-400 hover:text-violet-300"
              >
                Let's Connect
              </a>
            </div>

            {/* Statistics */}
            <div className="mt-16 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/10 pt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.15 }}
                >
                  <p className="font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-zinc-500 sm:text-sm">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Minimal Abstract QA Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center"
          >
            {/* Background glow */}
            <div className="absolute inset-[15%] rounded-full bg-violet-600/20 blur-[75px]" />

            {/* Outer rotating ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[7%] rounded-full border border-violet-400/15"
            >
              <span className="absolute left-[18%] top-[8%] h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_18px_5px_rgba(139,92,246,0.5)]" />
              <span className="absolute bottom-[12%] right-[17%] h-1.5 w-1.5 rounded-full bg-violet-300" />
            </motion.div>

            {/* Inner rotating ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 32,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[18%] rounded-full border border-dashed border-violet-300/20"
            >
              <span className="absolute right-[5%] top-[25%] h-2 w-2 rounded-full bg-purple-400" />
            </motion.div>

            {/* Soft inner circle */}
            <div className="absolute inset-[25%] rounded-full border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.13] via-purple-500/[0.06] to-transparent shadow-[0_0_80px_rgba(139,92,246,0.12)] backdrop-blur-sm" />

            {/* Central shield */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 flex h-32 w-32 items-center justify-center rounded-[2rem] border border-violet-300/30 bg-gradient-to-br from-violet-500/25 to-purple-900/30 shadow-[0_0_60px_rgba(139,92,246,0.2)] sm:h-36 sm:w-36"
            >
              <ShieldCheck
                size={68}
                strokeWidth={1.2}
                className="text-violet-200"
              />
            </motion.div>

            {/* Floating accent icons */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[9%] top-[20%] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#17131f] text-violet-300 shadow-xl"
            >
              <Check size={25} />
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute bottom-[19%] left-[9%] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#17131f] text-violet-300 shadow-xl"
            >
              <Bug size={24} />
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.8,
              }}
              className="absolute bottom-[12%] right-[17%] flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#17131f] text-violet-300 shadow-xl"
            >
              <Code2 size={21} />
            </motion.div>

          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-14 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-500 transition hover:text-violet-300"
        >
          Scroll to explore
          <ArrowDown size={15} />
        </motion.a>
      </div>
    </section>
  );
}
