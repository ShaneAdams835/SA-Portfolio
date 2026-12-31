
"use client";

import { ArrowUp, Heart } from "lucide-react";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08080d]">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          {/* Brand */}
          <a
            href="#home"
            className="text-xl font-bold tracking-tight text-white transition hover:text-violet-300"
          >
            Shane<span className="text-violet-400">.</span>
          </a>

          {/* Copyright */}
          <p className="text-center text-sm text-zinc-500">
            © {currentYear} Shane Adams. All rights reserved.
          </p>

          {/* Built With */}
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            Built with
            <Heart
              size={14}
              className="fill-violet-400 text-violet-400"
            />
            for quality.
          </div>

          {/* Back to Top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-full border border-white/10 p-3 text-zinc-400 transition duration-300 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-300"
          >
            <ArrowUp size={18} />
          </a>

        </div>
      </div>
    </footer>
  );
}
