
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
    description: "Comprehensive software testing and validation.",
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
    description: "Planning, execution, and quality ownership.",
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
    description: "Tools supporting efficient test automation.",
    skills: ["Selenium", "Cypress", "Appium"],
  },
  {
    icon: Workflow,
    title: "Development Practices",
    description: "Quality integration across development workflows.",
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
    description: "Applying AI to modernize testing practices.",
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
    description: "Quality engineering across diverse domains.",
    skills: ["Fintech", "Healthcare", "HR Technology", "E-Commerce"],
  },
];

export default function Skills() {
  return (
    <section id="expertise" className="section-padding relative overflow-hidden">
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
            Expertise
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            The skills behind
            <span className="gradient-text">
              {" "}quality engineering.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
            A combination of testing expertise, automation capabilities,
            strategic thinking, and modern QA practices to help deliver
            reliable software.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.045] sm:p-7"
              >
                {/* Icon */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition duration-300 group-hover:border-violet-400/40 group-hover:bg-violet-500/15">
                  <Icon size={22} strokeWidth={1.8} />
                </div>

                {/* Heading */}
                <h3 className="text-lg font-semibold text-white">
                  {group.title}
                </h3>

                <p className="mt-2 min-h-10 text-sm leading-6 text-zinc-500">
                  {group.description}
                </p>

                {/* Skills */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs font-medium text-zinc-400 transition duration-200 hover:border-violet-400/30 hover:text-violet-300"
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
