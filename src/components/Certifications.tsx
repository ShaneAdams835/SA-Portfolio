
"use client";

import { motion } from "motion/react";
import {
  Award,
  BadgeCheck,
  BrainCircuit,
  Target,
  TrendingUp,
} from "lucide-react";

const highlights = [
  {
    icon: Target,
    title: "Risk-Based Testing",
    description:
      "Identifying critical risks and prioritizing testing efforts to improve product quality.",
  },
  {
    icon: BrainCircuit,
    title: "AI-Driven QA",
    description:
      "Exploring generative AI tools and modern QA practices to improve testing efficiency.",
  },
  {
    icon: TrendingUp,
    title: "Quality Engineering",
    description:
      "Strengthening test coverage, defect detection, and release confidence through strategic testing.",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding relative overflow-hidden">
      <div className="ambient-glow -left-40 top-40 opacity-40" />

      <div className="container relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Certification & Highlights
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Knowledge backed by
            <span className="gradient-text">
              {" "}continuous growth.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
            A strong foundation in software testing, combined with a
            continuous focus on modern quality engineering practices.
          </p>
        </motion.div>

        {/* Certification Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative mb-12 overflow-hidden rounded-2xl border border-violet-400/20 bg-white/[0.035] p-7 transition duration-300 hover:border-violet-400/40 sm:p-10"
        >
          <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-300 transition group-hover:bg-violet-500/15">
              <Award size={32} strokeWidth={1.7} />
            </div>

            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
                Professional Certification
              </p>

              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                ISTQB® Certified Tester
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                International Software Testing Qualifications Board
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-2 text-sm font-medium text-emerald-300">
              <BadgeCheck size={18} />
              Certified
            </div>
          </div>
        </motion.div>

        {/* Professional Highlights */}
        <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Professional Highlights
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.045] sm:p-7"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition group-hover:bg-violet-500/15">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
