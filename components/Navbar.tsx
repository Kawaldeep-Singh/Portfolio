"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextScramble } from "@/components/TextScramble";
import { MagneticButton } from "@/components/MagneticButton";
import { BrandMark } from "@/components/BrandMark";
import { cn } from "@/lib/utils";

const sectionIds = ["hero", ...siteConfig.navLinks.map((item) => item.id)];

/**
 * Sticky dark-glass navbar aligned cleanly to `w-[88%] max-w-7xl mx-auto`
 * with solid Emerald active pill and animated mobile menu.
 */
export function Navbar() {
  const activeSection = useActiveSection(sectionIds, "hero");
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-dark-border bg-dark-bg/90 py-3 shadow-card-dark backdrop-blur-xl"
            : "bg-dark-bg/50 py-4 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex w-[88%] max-w-7xl items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="group flex items-center gap-3"
            aria-label="Kawaldeep Singh home"
          >
            <BrandMark
              size="md"
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-base font-bold tracking-tight text-dark-ink">
              Kawaldeep<span className="text-brand-bright">.</span>
            </span>
          </a>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
            {siteConfig.navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-white"
                      : "text-dark-muted hover:text-dark-ink"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill-v2"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-brand shadow-brand-glow"
                    />
                  )}
                  <TextScramble text={item.label} />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.cvPath}
              download="Kawaldeep_Singh_CV.pdf"
              className="hidden items-center gap-1.5 rounded-full border border-dark-border bg-dark-surface px-4 py-2 text-xs font-semibold text-dark-ink transition hover:border-brand hover:text-brand-bright lg:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-brand-bright" />
              <span>CV</span>
            </a>

            <div className="hidden sm:block">
              <MagneticButton
                href="#contact"
                onClick={() => scrollTo("#contact")}
                className="gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white shadow-brand-glow transition hover:bg-brand-deep"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-dark-border bg-dark-surface text-dark-ink md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 4%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto overscroll-contain bg-dark-bg/95 px-6 pb-8 pt-24 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
              {siteConfig.navLinks.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * idx }}
                  className={cn(
                    "flex items-center justify-between border-b border-dark-border py-3 font-display text-3xl font-semibold",
                    activeSection === item.id ? "text-brand-bright" : "text-dark-ink"
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-dark-muted">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.cvPath}
                  download="Kawaldeep_Singh_CV.pdf"
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-dark-border bg-dark-surface px-4 py-3 text-sm font-semibold text-dark-ink"
                >
                  Download CV
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-brand px-4 py-3 text-sm font-semibold text-white"
                >
                  Hire Me
                </a>
              </div>
              <p className="font-mono text-xs text-dark-muted">
                {siteConfig.email} &bull; {siteConfig.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
