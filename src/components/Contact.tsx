
"use client";

import { motion } from "motion/react";
import {
    ArrowUpRight,
    Mail,
} from "lucide-react";

export default function Contact() {
    return (
        <section
            id="contact"
            className="section-padding relative overflow-hidden"
        >
            <div className="ambient-glow -right-40 top-20" />
            <div className="ambient-glow -left-40 bottom-0 opacity-50" />

            <div className="container relative z-10">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-14 max-w-2xl text-center"
                >
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                        Get In Touch
                    </p>

                    <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                        Let's build something
                        <span className="gradient-text">
                            {" "}great together.
                        </span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-zinc-400">
                        Whether you're looking for a QA Engineer, need help
                        improving software quality, or want to discuss a
                        collaboration, I'd love to hear from you.
                    </p>
                </motion.div>

                {/* Contact Cards */}
                <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">

                    {/* Email Card */}
                    <motion.a
                        href="mailto:shaneadams835@gmail.com"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ y: -5 }}
                        className="group rounded-2xl border border-violet-400/20 bg-white/[0.03] p-8 transition duration-300 hover:border-violet-400/50 hover:bg-violet-500/[0.05]"
                    >
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition group-hover:bg-violet-500/20">
                            <Mail size={25} />
                        </div>

                        <p className="mb-2 text-sm text-zinc-500">
                            Drop me an email
                        </p>

                        <div className="flex items-center justify-between gap-3">
                            <h3 className="break-all text-lg font-semibold text-white transition group-hover:text-violet-300 sm:text-xl">
                                shaneadams835@gmail.com
                            </h3>

                            <ArrowUpRight
                                size={21}
                                className="shrink-0 text-zinc-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                            />
                        </div>

                        <p className="mt-4 text-sm text-zinc-500">
                            For opportunities, projects, and collaborations.
                        </p>
                    </motion.a>

                    {/* Social Links Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        whileHover={{ y: -5 }}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:border-violet-400/30"
                    >
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                            <ArrowUpRight size={25} />
                        </div>

                        <p className="mb-2 text-sm text-zinc-500">
                            Let's connect
                        </p>

                        <h3 className="text-xl font-semibold text-white">
                            Find me online
                        </h3>

                        <p className="mt-4 text-sm text-zinc-500">
                            Connect with me professionally or explore my work.
                        </p>

                        <div className="flex gap-3">
                                {/* LinkedIn
                                <a
                                    href="https://www.linkedin.com/in/shane-adams-4a617b439/"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition hover:border-violet-400/40 hover:text-violet-300"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </a> */}

                                {/* GitHub */}
                                <a
                                    href="https://github.com/ShaneAdams835"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub"
                                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition hover:border-violet-400/40 hover:text-violet-300"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M12 .297a12 12 0 0 0-3.795 23.383c.6.111.82-.26.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.304-5.466-1.333-5.466-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 6.007 0c2.291-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.805 5.624-5.475 5.921.43.372.815 1.102.815 2.222v3.293c0 .32.216.694.825.576A12 12 0 0 0 12 .297" />
                                    </svg>
                                </a>
                            </div>
                    </motion.div>
                </div>

                {/* Closing Message */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mt-12 text-center text-sm text-zinc-500"
                >
                    Looking forward to hearing from you.
                    <span className="ml-1 text-violet-400">✦</span>
                </motion.p>

            </div>
        </section>
    );
}
