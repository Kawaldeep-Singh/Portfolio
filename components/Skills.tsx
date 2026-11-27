"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  SiHtml5,
  SiJavascript,
  SiPhp,
  SiLaravel,
  SiReact,
  SiNodedotjs,
  SiNextdotjs,
  SiTypescript,
  SiRedux,
  SiExpress,
  SiGraphql,
  SiMysql,
  SiMongodb,
  SiTailwindcss,
  SiGithub,
  SiGithubactions,
  SiDocker,
  SiNginx,
  SiGit,
  SiPostman,
  SiJira,
  SiCpanel,
} from "react-icons/si";
import { FaCss3Alt, FaAws, FaDatabase } from "react-icons/fa6";
import {
  TbBrandReactNative,
  TbApi,
  TbAutomation,
  TbRoute,
  TbServer,
} from "react-icons/tb";
import {
  MdSecurity,
  MdCloudQueue,
  MdPublic,
  MdAnalytics,
  MdHub,
  MdShield,
  MdLock,
  MdDns,
  MdRocketLaunch,
  MdFolderShared,
  MdDataObject,
  MdStore,
} from "react-icons/md";
import { VscVscode } from "react-icons/vsc";
import {
  techTabs,
  techStackData,
  type AccentToken,
  type TechCategoryKey,
} from "@/data/skills";
import { BrandMark } from "@/components/BrandMark";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const iconComponentMap: Record<string, React.ElementType> = {
  SiReact,
  SiNextdotjs,
  TbBrandReactNative,
  SiRedux,
  SiTailwindcss,
  SiHtml5,
  FaCss3Alt,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiLaravel,
  TbApi,
  SiGraphql,
  MdSecurity,
  SiMongodb,
  SiMysql,
  FaDatabase,
  MdDataObject,
  FaAws,
  MdCloudQueue,
  MdPublic,
  MdAnalytics,
  TbAutomation,
  TbRoute,
  TbServer,
  MdHub,
  MdShield,
  SiDocker,
  SiGithubactions,
  SiNginx,
  MdLock,
  MdDns,
  MdRocketLaunch,
  SiGit,
  SiGithub,
  SiPostman,
  VscVscode,
  SiJira,
  SiCpanel,
  MdFolderShared,
};

const ACCENT_ICON_CLASS: Record<AccentToken, string> = {
  crimson: "text-brand",
  emerald: "text-accent-emerald",
  amber: "text-accent-amber",
  navy: "text-accent-navy",
  white: "text-dark-ink",
};

const ACCENT_HOVER_BORDER: Record<AccentToken, string> = {
  crimson: "hover:border-brand/60 hover:shadow-brand-glow",
  emerald: "hover:border-accent-emerald/60 hover:shadow-emerald-glow",
  amber: "hover:border-accent-amber/60 hover:shadow-amber-glow",
  navy: "hover:border-accent-navy/60 hover:shadow-navy-glow",
  white: "hover:border-brand/60 hover:shadow-brand-glow",
};

/**
 * Section 3 (Dark Obsidian): Modern Frameworks & Digital Ecosystems aligned to
 * `w-[88%] max-w-7xl mx-auto` with Emerald pill tabs and multi-accent icon cards.
 */
export function Skills() {
  const [activeTab, setActiveTab] = useState<TechCategoryKey>("frontend");
  const reducedMotion = useReducedMotion();

  const currentItems = techStackData[activeTab] || [];

  useEffect(() => {
    const { ScrollTrigger } = ensureGsapRegistered();
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(raf);
  }, [activeTab]);

  return (
    <section
      id="skills"
      className="bg-dot-pattern-dark relative overflow-hidden bg-dark-bg py-20 text-dark-ink sm:py-24"
    >
      {/* Subtle solid ambient lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-brand/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-accent-amber/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto w-[88%] max-w-7xl">
        {/* Centered Section Heading */}
        <div className="mx-auto mb-10 max-w-3xl space-y-4 text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-dark-border bg-dark-surface px-4 py-1.5 shadow-card-dark">
            <BrandMark size="sm" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-brand-bright">
              Engineered For Growth
            </span>
          </div>

          <h2 className="font-display text-3xl font-bold tracking-tight text-dark-ink sm:text-5xl">
            Modern Frameworks &amp;{" "}
            <span className="text-brand-bright">Digital Ecosystems</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-dark-muted">
            The battle-tested platforms, high-speed cloud infrastructure, and smart
            automation driving your business forward.
          </p>
        </div>

        {/* 6 Tabs Pill Buttons (Horizontal scroll on mobile) */}
        <div className="mb-10 flex justify-center sm:mb-12">
          <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-dark-border bg-dark-surface px-2 py-1.5 shadow-card-dark backdrop-blur-xl sm:gap-2 sm:p-1.5">
            {techTabs.map((tab) => {
              const isActive = activeTab === tab.key;

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative min-h-9 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold transition-colors sm:min-h-11 sm:px-5 sm:py-2.5 sm:text-sm ${
                    isActive ? "text-white" : "text-dark-muted hover:text-dark-ink"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTechTabPill"
                      className="absolute inset-0 rounded-full bg-brand shadow-brand-glow"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Centered, Wrapping Tech Icon Grid */}
        <div className="min-h-[220px] sm:min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={reducedMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3 sm:gap-6"
            >
              {currentItems.map((item, index) => {
                const IconComponent = iconComponentMap[item.iconName] || MdStore;
                const iconColorClass = ACCENT_ICON_CLASS[item.accent];
                const hoverClass = ACCENT_HOVER_BORDER[item.accent];

                return (
                  <motion.div
                    key={item.name}
                    title={`${item.name} — ${item.level}%`}
                    data-cursor="hover"
                    initial={
                      reducedMotion ? false : { opacity: 0, y: 20, scale: 0.8 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.4,
                            delay: index * 0.035,
                            type: "spring",
                            stiffness: 300,
                            damping: 20,
                          }
                    }
                    whileHover={
                      reducedMotion
                        ? undefined
                        : {
                            y: -6,
                            scale: 1.06,
                            transition: { duration: 0.2 },
                          }
                    }
                    className={`group relative flex h-24 w-24 cursor-pointer select-none flex-col items-center justify-center rounded-2xl border border-dark-border bg-dark-surface p-2 shadow-card-dark backdrop-blur-xl transition-all duration-300 sm:h-32 sm:w-32 sm:p-3 ${hoverClass}`}
                  >
                    {/* Brand Icon */}
                    <div
                      className={`mb-1.5 flex h-8 w-8 items-center justify-center transition-transform duration-300 group-hover:scale-110 sm:mb-2 sm:h-11 sm:w-11 ${iconColorClass}`}
                    >
                      <IconComponent className="h-6 w-6 sm:h-8 sm:w-8" />
                    </div>

                    {/* Label */}
                    <span className="line-clamp-2 text-center text-[10px] font-semibold leading-tight text-dark-ink transition-colors group-hover:text-brand-bright sm:text-xs">
                      {item.name}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
