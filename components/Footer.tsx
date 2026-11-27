"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";

/**
 * Portfolio footer with social links and smooth "Back to top" trigger.
 */
export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative border-t border-black/10 bg-zinc-50/70 py-10 dark:border-white/10 dark:bg-[#050505]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-semibold text-zinc-900 dark:text-white">
            {siteConfig.name}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} &bull; Crafted with Next.js, Three.js, GSAP &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-black/5 text-zinc-700 transition hover:border-cyan-400/50 hover:text-cyan-400 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-black/5 text-zinc-700 transition hover:border-violet-400/50 hover:text-violet-400 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-black/5 text-zinc-700 transition hover:border-cyan-400/50 hover:text-cyan-400 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
          >
            <Mail className="h-4 w-4" />
          </a>

          <MagneticButton
            onClick={() => scrollTo(0)}
            ariaLabel="Back to top"
            className="ml-2 gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-zinc-900 transition hover:border-cyan-400/50 hover:bg-cyan-400/10 dark:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
