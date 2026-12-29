
"use client";

import { motion } from "motion/react";
import {
  Bug,
  Code2,
  Globe,
  Workflow,
  BrainCircuit,
  ClipboardCheck,
} from "lucide-react";

const skillGroups = [
  {
    icon: Bug,
    title: "Testing Expertise",
    skills: [
      "Manual Testing",
      "Automation Testing",
      "API Testing",
      "Integration Testing",
      "Regression Testing",
      "End-to-End Testing",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "QA Strategy & Management",
    skills: [
      "Test Strategy",
      "Test Planning",
      "Test Case Design",
      "Test Execution",
      "Defect Management",
      "Release Quality",
    ],
  },
  {
    icon: Code2,
    title: "Automation Tools",
    skills: ["Selenium", "Cypress", "Appium"],
  },
  {
    icon: Workflow,
    title: "Development Practices",
    skills: [
      "Agile / Scrum",
      "CI/CD Testing",
      "Automation Frameworks",
      "Cross-functional Collaboration",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI-Driven QA",
    skills: [
      "Generative AI Tooling",
      "AI-assisted Test Design",
      "Testing Efficiency",
      "Intelligent QA Practices",
    ],
  },
  {
    icon: Globe,
    title: "Industry Experience",
    skills: ["Fintech", "Healthcare", "HR Technology", "E-Commerce"],
  },
];

export default function Skills() {
  return (
    <section id="expertise" className="section-padding relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Expertise
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            The skills behind
            <span className="gradient-text"> quality engineering.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-zinc-400">
            A combination of testing expertise, automation capabilities,
            strategic thinking, and modern QA practices to help deliver
            reliable software.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/[0.04]"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition group-hover:bg-violet-500/20">
                  <Icon size={22} />
                </div>

                <h3 className="mb-5 text-lg font-semibold text-white">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs text-zinc-400 transition hover:border-violet-400/30 hover:text-violet-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
