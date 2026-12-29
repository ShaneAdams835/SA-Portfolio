
"use client";

import { motion } from "motion/react";
import {
    ArrowUpRight,
    Mail,
    Send,
    MessageSquare,
} from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="section-padding relative overflow-hidden">
            <div className="ambient-glow -right-40 top-20" />

            <div className="container relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14 max-w-2xl"
                >
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                        Get In Touch
                    </p>

                    <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                        Let's build something
                        <span className="gradient-text"> great together.</span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-zinc-400">
                        Whether you're looking for a QA Engineer, need help improving
                        software quality, or want to discuss a collaboration, I'd
                        love to hear from you.
                    </p>
                </motion.div>

                <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                                <Mail size={22} />
                            </div>

                            <p className="text-sm text-zinc-500">Email Me</p>

                            <a
                                href="mailto:shaneadams835@gmail.com"
                                className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-white transition hover:text-violet-300"
                            >
                                shaneadams835@gmail.com
                                <ArrowUpRight size={17} />
                            </a>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                            <p className="mb-5 text-sm font-semibold text-white">
                                Connect with me
                            </p>


                            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                                <p className="mb-5 text-sm font-semibold text-white">
                                    Connect with me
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
                            </div>

                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        onSubmit={(event) => {
                            event.preventDefault();
                            const form = event.currentTarget;
                            const data = new FormData(form);

                            const subject = encodeURIComponent(
                                String(data.get("subject"))
                            );
                            const body = encodeURIComponent(
                                `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
                            );

                            window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
                        }}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-9"
                    >
                        <div className="mb-7 flex items-center gap-3">
                            <MessageSquare className="text-violet-300" size={21} />
                            <h3 className="text-xl font-semibold text-white">
                                Send a Message
                            </h3>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Your Name
                                </label>
                                <input
                                    required
                                    name="name"
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/50"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Your Email
                                </label>
                                <input
                                    required
                                    name="email"
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/50"
                                />
                            </div>
                        </div>

                        <div className="mt-5">
                            <label className="mb-2 block text-sm text-zinc-400">
                                Subject
                            </label>
                            <input
                                required
                                name="subject"
                                type="text"
                                placeholder="Let's discuss an opportunity..."
                                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/50"
                            />
                        </div>

                        <div className="mt-5">
                            <label className="mb-2 block text-sm text-zinc-400">
                                Message
                            </label>
                            <textarea
                                required
                                name="message"
                                rows={5}
                                placeholder="Tell me a little about your project or opportunity..."
                                className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/50"
                            />
                        </div>

                        <button
                            type="submit"
                            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-violet-400"
                        >
                            Send Message <Send size={17} />
                        </button>

                        <p className="mt-4 text-center text-xs text-zinc-500">
                            Your email application will open with the message prepared.
                        </p>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
