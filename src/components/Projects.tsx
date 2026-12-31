
"use client";

import { motion } from "motion/react";
import { Code2, ShieldCheck, ShoppingCart } from "lucide-react";

const projects = [
  {
    number: "01",
    category: "FINTECH",
    title: "ABFinance",
    description:
      "Digital Finance Platform, Delivering Smarter Financial Solutions for Modern Businesses.",
    icon: ShieldCheck,
    tags: [
      "Functional Testing",
      "API Testing",
      "Regression Testing",
      "Integration Testing",
    ],
    contribution:
      "Contributed to platform quality through functional, API, regression, and integration testing. Validated financial workflows, identified defects, and supported reliable releases.",
  },
  {
    number: "02",
    category: "HEALTHCARE",
    title: "KinderSystems",
    description:
      "Leading Child Care Subsidy Management Software Platform, Empowering Agencies and Providers with Smarter, Reliable Technology.",
    icon: Code2,
    tags: [
      "Manual Testing",
      "E2E Testing",
      "Test Planning",
      "Defect Management",
    ],
    contribution:
      "Performed manual and end-to-end testing of application workflows, designed test scenarios, managed defects, and helped ensure reliable functionality across the platform.",
  },
  {
    number: "03",
    category: "HRMS",
    title: "Kallidus",
    description:
      "Cloud-Based HR Platform Specializing in Onboarding and Offboarding Processes.",
    icon: ShoppingCart,
    tags: [
      "Selenium",
      "Automation",
      "API Testing",
      "Database Testing",
    ],
    contribution:
      "Contributed to automation and API testing, validated onboarding and offboarding workflows, and supported application quality through systematic testing and defect identification.",
  },
  {
    number: "04",
    category: "OPERATIONS & SALES",
    title: "Recurate",
    subtitle: "Acquired by Trove Recommerce",
    description:
      "Resale Operating System for Online, In-store and Warehouse Systems.",
    icon: ShoppingCart,
    tags: [
      "Playwright",
      "Automation",
      "API Testing",
      "Manual Testing",
      "Test Planning",
    ],
    contribution:
      "Supported application quality through automation, API, and manual testing. Designed test scenarios, validated business workflows, and helped identify functional issues.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="ambient-glow -right-40 top-40 opacity-40" />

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
            Selected Work
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Turning testing into
            <span className="gradient-text">
              {" "}real-world quality.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
            Explore examples of QA disciplines and testing scenarios
            relevant to the industries I have worked across.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.045] sm:p-8"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium tracking-widest text-violet-400">
                    {project.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition group-hover:bg-violet-500/15">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Project Information */}
                <div className="mt-7">
                  <p className="text-xs font-semibold tracking-[0.25em] text-violet-400">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
                    {project.title}
                  </h3>

                  {project.subtitle && (
                    <p className="mt-2 text-xs text-zinc-500">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="mt-4 text-sm leading-7 text-zinc-400">
                    {project.description}
                  </p>
                </div>

                {/* Testing Skills */}
                <div className="mt-7">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Testing Focus
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-400 transition hover:border-violet-400/30 hover:text-violet-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contribution */}
                <div className="mt-8 flex-1 border-t border-white/10 pt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-violet-300">
                    My Contribution
                  </p>

                  <p className="text-sm leading-7 text-zinc-400">
                    {project.contribution}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
