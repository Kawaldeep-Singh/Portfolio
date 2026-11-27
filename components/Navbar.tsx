"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/components/ThemeProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TextScramble } from "@/components/TextScramble";
import { MagneticButton } from "@/components/MagneticButton";
import { cn } from "@/lib/utils";

const sectionIds = ["hero", ...siteConfig.navLinks.map((item) => item.id)];

/**
 * Sticky glassmorphism navbar with active-section tracking, theme switch,
 * text-scramble nav links, and fullscreen mobile navigation drawer.
 */
export function Navbar() {
  const activeSection = useActiveSection(sectionIds, "hero");
  const { theme, toggleTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
            ? "border-b border-black/10 bg-white/75 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-[#050505]/75"
            : "bg-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="group flex items-center gap-2.5"
            aria-label="Kawaldeep Singh home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/40 bg-gradient-to-br from-violet-600/20 to-cyan-500/20 font-display text-sm font-bold text-zinc-900 shadow-[0_0_20px_rgba(124,58,237,0.25)] transition-transform duration-300 group-hover:scale-105 dark:text-white">
              KS
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-zinc-900 dark:text-white sm:inline-block">
              Kawaldeep<span className="text-cyan-400">.</span>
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
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-violet-500/30 bg-violet-500/10 dark:bg-white/10"
                    />
                  )}
                  <TextScramble text={item.label} />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-black/5 text-zinc-800 transition hover:border-violet-500/50 hover:text-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-cyan-300"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <div className="hidden sm:block">
              <MagneticButton
                href="#contact"
                onClick={() => scrollTo("#contact")}
                className="gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.35)] transition hover:brightness-110"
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-black/5 text-zinc-900 dark:border-white/10 dark:bg-white/5 dark:text-white md:hidden"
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
            className="fixed inset-0 z-40 flex flex-col justify-between bg-white/95 px-6 pb-10 pt-28 backdrop-blur-2xl dark:bg-[#050505]/95 md:hidden"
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
                    "flex items-center justify-between border-b border-black/10 py-3 font-display text-3xl font-semibold dark:border-white/10",
                    activeSection === item.id
                      ? "bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent"
                      : "text-zinc-900 dark:text-white"
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-zinc-500">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.cvPath}
                  download
                  className="inline-flex flex-1 items-center justify-center rounded-xl border border-black/15 px-4 py-3 text-sm font-semibold text-zinc-900 dark:border-white/15 dark:text-white"
                >
                  Download CV
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-3 text-sm font-semibold text-white"
                >
                  Hire Me
                </a>
              </div>
              <p className="font-mono text-xs text-zinc-500">
                {siteConfig.email} &bull; {siteConfig.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
