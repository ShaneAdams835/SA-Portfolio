"use client";

import { ArrowUp, Heart } from "lucide-react";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08080d]">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
          <a
            href="#home"
            className="text-xl font-bold tracking-tight text-white"
          >
            Shane<span className="text-purple-400">.</span>
          </a>

          <p className="text-center text-sm text-gray-400">
            © {currentYear} Shane Adams. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-sm text-gray-400">
            Built with <Heart size={14} className="fill-purple-400 text-purple-400" /> 
            for quality.
          </div>

          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-full border border-white/10 p-3 text-gray-300 transition hover:border-purple-400 hover:text-purple-400"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}