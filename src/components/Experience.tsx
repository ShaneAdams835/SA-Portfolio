
"use client";

import { motion } from "motion/react";
import { BriefcaseBusiness, MapPin } from "lucide-react";

const experiences = [
    {
        role: "Senior QA Engineer",
        company: "Agile17",
        period: "December 2024 – Present",
        location: "Remote",
        type: "Full-time",
        current: true,
        description:
            "Leading quality engineering activities across software development projects, focusing on test strategy, automation, risk-based testing, and release quality.",
        responsibilities: [
            "Own test planning and execution to maintain quality throughout the software development lifecycle.",
            "Perform manual, automation, API, integration, regression, and end-to-end testing.",
            "Collaborate with developers, product managers, and stakeholders to identify risks and establish quality standards.",
            "Drive defect management, test coverage improvements, and release readiness.",
            "Leverage AI-driven QA practices and generative tooling to improve testing efficiency.",
        ],
    },
    {
        role: "QA Engineer",
        company: "Agile17",
        period: "January 2023 – November 2024",
        location: "Remote",
        type: "Full-time",
        current: false,
        description:
            "Contributed to software quality through comprehensive test execution, defect investigation, and collaboration with cross-functional Agile teams.",
        responsibilities: [
            "Designed, maintained, and executed test cases based on functional and business requirements.",
            "Performed manual, API, integration, regression, and end-to-end testing.",
            "Identified, documented, and tracked defects using established QA processes.",
            "Worked closely with developers to reproduce issues and verify fixes.",
            "Participated in Agile ceremonies and supported sprint testing and release activities.",
        ],
    },
    {
        role: "Junior QA Engineer",
        company: "Agile17",
        period: "December 2021 – December 2022",
        location: "Remote",
        type: "Full-time",
        current: false,
        description:
            "Built a strong foundation in software testing, quality assurance processes, and Agile software development practices.",
        responsibilities: [
            "Executed functional, exploratory, and regression test cases.",
            "Reported and documented software defects with clear reproduction steps.",
            "Assisted in preparing test scenarios and test documentation.",
            "Collaborated with developers and QA team members to validate bug fixes.",
            "Developed practical knowledge of software testing methodologies and quality standards.",
        ],
    },
];

export default function Experience() {
    return (
        <section id="experience" className="section-padding relative">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14 max-w-2xl"
                >
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                        Career Journey
                    </p>

                    <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                        Experience built on
                        <span className="gradient-text"> delivering quality.</span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-zinc-400">
                        From building a foundation in software testing to leading
                        quality engineering initiatives, my journey reflects a
                        continuous focus on product reliability and engineering excellence.
                    </p>
                </motion.div>

                <div className="relative max-w-4xl">
                    {/* Timeline */}
                    <div className="absolute bottom-0 left-[15px] top-0 w-px bg-gradient-to-b from-violet-500 via-violet-500/30 to-transparent sm:left-[19px]" />

                    {
                        experiences.map((experience, index) => (
                            <motion.div
                                key={`${experience.company}-${experience.role}`}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                className="relative pb-8 pl-12 sm:pl-16"
                            >
                                {/* Timeline Icon */}
                                <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-violet-400/40 bg-[#0b0912] text-violet-300 sm:h-10 sm:w-10">
                                    <BriefcaseBusiness size={17} />
                                </div>

                                {/* Experience Card */}
                                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-violet-400/30 sm:p-8">
                                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                        <div>
                                            <h3 className="text-xl font-bold text-white sm:text-2xl">
                                                {experience.role}
                                            </h3>

                                            <p className="mt-2 text-lg font-medium text-violet-300">
                                                {experience.company}
                                            </p>
                                        </div>

                                        {experience.current && (
                                            <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                                                Current Role
                                            </span>
                                        )}
                                    </div>

                                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-zinc-500">
                                        <span>{experience.period}</span>

                                        <span className="inline-flex items-center gap-1.5">
                                            <MapPin size={14} />
                                            {experience.location}
                                        </span>

                                        <span>{experience.type}</span>
                                    </div>

                                    <p className="mt-6 text-sm leading-7 text-zinc-400">
                                        {experience.description}
                                    </p>

                                    <div className="mt-7">
                                        <h4 className="mb-4 text-sm font-semibold text-zinc-200">
                                            Key Responsibilities
                                        </h4>

                                        <ul className="space-y-3">
                                            {experience.responsibilities.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex gap-3 text-sm leading-7 text-zinc-400"
                                                >
                                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                </div>
            </div>
        </section>
    );
}
