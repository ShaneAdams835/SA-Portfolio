
"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Code2, ShieldCheck, ShoppingCart } from "lucide-react";

const projects = [
  {
    number: "01",
    category: "FINTECH",
    title: "ABFinance",
    description:
      "Digital Finance Platform, Delivering Smarter Financial Solutions for Modern Businesses.",
    icon: ShieldCheck,
    tags: ["Functional Testing", "API Testing", "Regression Testing", "Integration Testing"],
    contribution: "Contributed to platform quality through functional, API, regression, and integration testing. Validated financial workflows, identified defects, and supported reliable releases."
  },
  {
    number: "02",
    category: "HEALTHCARE",
    title: "KinderSystems",
    description:
      "Leading Child Care Subsidy Management Software Platform, Empowering Agencies and Providers with Smarter, Reliable Technology.",
    icon: Code2,
    tags: ["Manual Testing", "E2E Testing", "Test Planning", "Defect Management"],
    contribution:
  "Performed manual and end-to-end testing of application workflows, designed test scenarios, managed defects, and helped ensure reliable functionality across the platform."
  },
  {
    number: "03",
    category: "HRMS",
    title: "Kallidus",
    description:
      "Cloud-Based HR Platform Specializing in Onboarding and Offboarding Processes.",
    icon: ShoppingCart,
    tags: ["Selenium", "Automation", "API Testing", "Database Testing"],
    contribution:
  "Contributed to automation and API testing, validated onboarding and offboarding workflows, and supported application quality through systematic testing and defect identification."
  },
  {
    number: "04",
    category: "OPERATIONS and SALES",
    title: "Recurate(acquired by Trove Recommerce)",
    description:
      "Resale Operating System for Online, In-store and Warehouse Systems.",
    icon: ShoppingCart,
    tags: ["Playwright", "Automation", "API Testing", "Manual Testing", "Test Planning"],
    contribution: "Supported application quality through automation, API, and manual testing. Designed test scenarios, validated business workflows, and helped identify functional issues."
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Selected Work
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Turning testing into
            <span className="gradient-text"> real-world quality.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-zinc-400">
            Explore examples of QA disciplines and testing scenarios
            relevant to the industries I have worked across.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/[0.04] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium tracking-widest text-violet-400">
                    {project.number}
                  </span>

                  <Icon
                    size={25}
                    className="text-zinc-500 transition group-hover:text-violet-300"
                  />
                </div>

                <p className="mt-8 text-xs font-semibold tracking-[0.25em] text-violet-400">
                  {project.category}
                </p>

                <h3 className="mt-3 text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-zinc-500">
                    {project.contribution}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-violet-300 transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
