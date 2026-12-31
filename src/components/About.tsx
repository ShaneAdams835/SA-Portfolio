
"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Target, ShieldCheck, Workflow } from "lucide-react";

const strengths = [
  {
    icon: Target,
    title: "Strategic Testing",
    description:
      "Building risk-based test strategies that improve coverage and catch critical issues early.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Engineering",
    description:
      "Driving product reliability through manual, automation, API, integration, and regression testing.",
  },
  {
    icon: Workflow,
    title: "Intelligent Automation",
    description:
      "Using automation frameworks, CI/CD practices, and AI-driven QA techniques to improve testing efficiency.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            About Me
          </p>

          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <h2 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Quality isn't just about finding bugs.
                <span className="gradient-text"> It's about building confidence.</span>
              </h2>

              <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-400">
                I'm Shane Adams, a Senior QA Engineer with 5+ years of
                experience helping teams deliver reliable, high-quality
                digital products across Fintech, Healthcare, HR, and
                E-commerce.
              </p>

              <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
                My approach combines strategic test planning, hands-on
                testing, intelligent automation, and API validation. I focus
                on identifying risks early, improving test coverage, and
                making quality a shared responsibility throughout the
                development lifecycle.
              </p>

              <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
                I'm also exploring AI-driven QA practices and generative
                tooling to make testing more efficient without compromising
                product quality.
              </p>


              <a
                href="#contact"
                className="group mt-8 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-300 shadow-[0_0_20px_rgba(139,92,246,0.08)] transition-all duration-300 hover:border-violet-400/60 hover:bg-violet-500/20 hover:text-white hover:shadow-[0_0_25px_rgba(139,92,246,0.2)]"
              >
                <span>Let's work together</span>
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

            </div>

            <div className="grid gap-4">
              {strengths.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-violet-400/40 hover:bg-violet-500/[0.05]"
                  >
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition group-hover:bg-violet-500/20">
                      <Icon size={21} />
                    </div>

                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-zinc-400">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
