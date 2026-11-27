"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";
import { BrandMark } from "@/components/BrandMark";

/**
 * Light-contrast footer aligned to `w-[88%] max-w-7xl mx-auto` following the dark Contact section.
 */
export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative border-t border-light-border bg-light-surface py-10 text-light-ink">
      <div className="mx-auto flex w-[88%] max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <BrandMark size="md" />
          <div>
            <p className="font-display text-base font-bold text-light-ink">
              {siteConfig.name}
            </p>
            <p className="text-xs text-light-muted">
              &copy; {new Date().getFullYear()} &bull; Full Stack Developer &amp; Team Lead &bull; Gurgaon, India
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-light-border bg-light-bg text-light-muted transition hover:border-brand hover:text-brand"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-light-border bg-light-bg text-light-muted transition hover:border-accent-emerald hover:text-accent-emerald"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-light-border bg-light-bg text-light-muted transition hover:border-accent-amber hover:text-accent-amber"
          >
            <Mail className="h-4 w-4" />
          </a>

          <MagneticButton
            onClick={() => scrollTo(0)}
            ariaLabel="Back to top"
            className="ml-2 gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white shadow-brand-glow transition hover:bg-brand-deep"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
