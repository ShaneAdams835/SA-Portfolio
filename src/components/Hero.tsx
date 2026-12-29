
"use client";

import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";



const stats = [
  { value: "5+", label: "Years of Experience" },
  { value: "4", label: "Industry Domains" },
  { value: "80%+", label: "Defect Detection" },
];

export default function Hero() {
  return (
    <section id = "home" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32">
      <div className="ambient-glow -right-40 top-20" />
      <div className="ambient-glow -bottom-80 -left-60" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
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

          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            I help build reliable digital experiences through strategic
            testing, intelligent automation, API validation, and
            AI-driven quality engineering.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-7 py-4 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-zinc-200 transition hover:border-violet-400 hover:text-violet-300"
            >
              Let's Connect
            </a>
          </div>

        </motion.div>

        <div className="mt-24 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/10 pt-8">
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

        <a
          href="#about"
          className="mt-14 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-500 transition hover:text-violet-300"
        >
          Scroll to explore <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
}