"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  Download,
  MapPin,
  Terminal,
  Users,
} from "lucide-react";
import { HeroCanvas } from "@/components/canvas/HeroCanvas";
import { SplitText } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { BrandMark } from "@/components/BrandMark";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { siteConfig } from "@/data/site";

type SnapshotTab = "stack" | "cloud" | "lead";

const SNAPSHOT_CONTENT: Record<
  SnapshotTab,
  {
    label: string;
    title: string;
    points: string[];
    chips: string[];
    badgeBg: string;
    badgeText: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  stack: {
    label: "Full Stack",
    title: "MERN, Next.js & Laravel Systems",
    points: [
      "SEO-first Next.js SSR/ISR storefronts & portals",
      "Secure Node.js / Express & Laravel REST/GraphQL APIs",
      "Cross-platform React Native Android & iOS apps",
    ],
    chips: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB"],
    badgeBg: "bg-brand/15",
    badgeText: "text-brand-bright",
    icon: Code2,
  },
  cloud: {
    label: "AWS & DevOps",
    title: "Production Cloud Infrastructure",
    points: [
      "EC2, S3, CloudFront, Lambda, Route 53 & ELB",
      "Dockerized services & GitHub Actions CI/CD",
      "Nginx reverse proxy, SSL & DNS hardening",
    ],
    chips: ["AWS", "Docker", "GitHub Actions", "Nginx", "Lambda"],
    badgeBg: "bg-accent-amber/15",
    badgeText: "text-accent-amber",
    icon: Cloud,
  },
  lead: {
    label: "Leadership",
    title: "Architecture & Team Mentorship",
    points: [
      "Owned end-to-end delivery of PropertyDekho247",
      "Structured code reviews & Git release workflows",
      "Mentoring junior engineers & interns on best practices",
    ],
    chips: ["System Design", "RBAC", "Code Reviews", "Agile"],
    badgeBg: "bg-accent-emerald/15",
    badgeText: "text-accent-emerald",
    icon: Users,
  },
};

/**
 * Section 1 (Dark Obsidian): Hero with Three.js wireframe backdrop, SplitText headline,
 * typewriter role rotation, magnetic CTAs, and interactive engineering overview card.
 */
export function Hero() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState<string>(siteConfig.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeSnapshot, setActiveSnapshot] = useState<SnapshotTab>("stack");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) {
      setTypedRole(siteConfig.roles[0]);
      return;
    }

    const currentRole = siteConfig.roles[roleIndex];
    const speed = isDeleting ? 38 : 72;

    const timer = setTimeout(() => {
      if (!isDeleting && typedRole.length < currentRole.length) {
        setTypedRole(currentRole.slice(0, typedRole.length + 1));
      } else if (!isDeleting && typedRole.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1350);
      } else if (isDeleting && typedRole.length > 0) {
        setTypedRole(currentRole.slice(0, typedRole.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % siteConfig.roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [isDeleting, reducedMotion, roleIndex, typedRole]);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setTilt({ x: y, y: x });
  };

  const resetCardTilt = () => setTilt({ x: 0, y: 0 });
  const currentSnapshot = SNAPSHOT_CONTENT[activeSnapshot];
  const SnapshotIcon = currentSnapshot.icon;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-dark-bg pb-20 pt-28 text-dark-ink sm:pt-32"
    >
      <HeroCanvas />

      {/* Subtle, refined ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-20 h-96 w-96 rounded-full bg-brand/8 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-1/4 h-96 w-96 rounded-full bg-accent-amber/6 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-[88%] max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left copy */}
        <div className="space-y-7 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-dark-border bg-dark-surface px-3 py-1.5 text-xs font-medium text-dark-ink shadow-card-dark"
          >
            <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-brand/50">
              <Image
                src={siteConfig.profileImage}
                alt={siteConfig.name}
                width={24}
                height={24}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span>Full Stack &amp; Team Lead</span>
              <span className="hidden sm:inline text-dark-muted">•</span>
              <span className="inline-flex items-center gap-1 font-semibold text-accent-emerald">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-emerald" />
                Open for Freelance
              </span>
            </div>
          </motion.div>

          <div className="space-y-4">
            <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-dark-ink min-[400px]:text-4xl sm:text-6xl xl:text-7xl break-words">
              <SplitText
                text="Hi, I'm Kawaldeep Singh"
                delay={0.2}
                highlightWords={["Kawaldeep", "Singh"]}
                highlightClassName="text-brand-bright"
              />
            </h1>

            <div className="flex min-h-[2.25rem] items-center gap-2 font-mono text-sm font-semibold text-accent-amber sm:gap-2.5 sm:text-xl">
              <Terminal className="h-4 w-4 shrink-0 text-brand-bright" />
              <span className="truncate">{typedRole}</span>
              <span
                aria-hidden="true"
                className="inline-block h-5 w-[2px] animate-pulse bg-brand-bright"
              />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="max-w-xl text-sm leading-relaxed text-dark-muted sm:text-lg"
          >
            Building production-grade MERN &amp; Next.js platforms, React Native mobile apps,
            and resilient AWS + Docker cloud infrastructure. Available for full-time roles and selective freelance projects.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.48 }}
            className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <MagneticButton
              href="#projects"
              onClick={() => scrollTo("#projects")}
              className="w-full justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-brand-glow transition hover:bg-brand-deep sm:w-auto"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={siteConfig.cvPath}
              download="Kawaldeep_Singh_CV.pdf"
              className="w-full justify-center gap-2 rounded-full border border-dark-border bg-dark-surface px-6 py-3.5 text-sm font-semibold text-dark-ink transition hover:border-brand hover:text-brand-bright sm:w-auto"
            >
              <Download className="h-4 w-4 text-brand-bright" />
              <span>Download CV</span>
            </MagneticButton>

            <MagneticButton
              href="#services"
              onClick={() => scrollTo("#services")}
              className="w-full justify-center gap-2 rounded-full border border-accent-emerald/40 bg-accent-emerald/10 px-6 py-3.5 text-sm font-semibold text-accent-emerald transition hover:bg-accent-emerald hover:text-white sm:w-auto"
            >
              <span>Hire for Freelance</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Interactive Engineering Overview Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="lg:col-span-5"
        >
          <div
            onMouseMove={handleCardMove}
            onMouseLeave={resetCardTilt}
            data-cursor="hover"
            style={{ perspective: "1000px" }}
          >
            <div
              style={{
                transform: reducedMotion
                  ? undefined
                  : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
              className="rounded-3xl border border-brand/40 bg-dark-surface/95 p-5 shadow-brand-glow backdrop-blur-xl transition-transform duration-200 ease-out sm:p-7"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dark-border pb-4">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-brand/50 shadow-sm sm:h-12 sm:w-12">
                    <Image
                      src={siteConfig.profileImage}
                      alt={siteConfig.name}
                      width={48}
                      height={48}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-dark-ink sm:text-base">
                      {siteConfig.name}
                    </p>
                    <p className="flex items-center gap-1 font-mono text-[10px] text-dark-muted sm:text-[11px]">
                      <MapPin className="h-3 w-3 text-brand-bright" />
                      {siteConfig.location}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-emerald/40 bg-accent-emerald/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-accent-emerald sm:px-3 sm:text-[11px]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-emerald" />
                  FREELANCE READY
                </span>
              </div>

              {/* Interactive Tabs */}
              <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-dark-border bg-dark-bg p-1 sm:mt-5 sm:gap-1.5">
                {(Object.keys(SNAPSHOT_CONTENT) as SnapshotTab[]).map((tabKey) => {
                  const isActive = activeSnapshot === tabKey;
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      onClick={() => setActiveSnapshot(tabKey)}
                      className={`truncate rounded-lg px-1.5 py-2 text-[11px] font-semibold transition sm:px-2.5 sm:text-xs ${
                        isActive
                          ? "bg-brand text-white shadow-sm"
                          : "text-dark-muted hover:text-dark-ink"
                      }`}
                    >
                      {SNAPSHOT_CONTENT[tabKey].label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Panel */}
              <div className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl sm:h-9 sm:w-9 ${currentSnapshot.badgeBg} ${currentSnapshot.badgeText}`}
                  >
                    <SnapshotIcon className="h-4 w-4" />
                  </span>
                  <h2 className="font-display text-sm font-bold text-dark-ink sm:text-base">
                    {currentSnapshot.title}
                  </h2>
                </div>

                <ul className="space-y-2">
                  {currentSnapshot.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-dark-muted sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-bright" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {currentSnapshot.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded border border-dark-border bg-dark-bg px-2 py-0.5 font-mono text-[10px] font-medium text-dark-ink sm:rounded-md sm:px-2.5 sm:py-1 sm:text-[11px]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick Metrics Footer */}
              <div className="mt-5 grid grid-cols-3 gap-1.5 border-t border-dark-border pt-4 text-center sm:mt-6 sm:gap-2">
                <div className="rounded-xl bg-dark-bg py-2 sm:py-2.5">
                  <p className="font-display font-mono text-base font-bold tabular-nums text-brand-bright sm:text-lg">2+</p>
                  <p className="text-[10px] font-medium text-dark-muted sm:text-[11px]">Years Exp</p>
                </div>
                <div className="rounded-xl bg-dark-bg py-2 sm:py-2.5">
                  <p className="font-display font-mono text-base font-bold tabular-nums text-accent-amber sm:text-lg">10+</p>
                  <p className="text-[10px] font-medium text-dark-muted sm:text-[11px]">Live Sites</p>
                </div>
                <div className="rounded-xl bg-dark-bg py-2 sm:py-2.5">
                  <p className="font-display font-mono text-base font-bold tabular-nums text-accent-emerald sm:text-lg">AWS</p>
                  <p className="text-[10px] font-medium text-dark-muted sm:text-[11px]">Cloud Ops</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo("#about")}
        aria-label="Scroll down to About section"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-dark-muted transition hover:text-brand-bright"
      >
        <span>Scroll</span>
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-dark-border bg-dark-surface p-1.5 transition-colors group-hover:border-brand">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-brand-bright" />
        </span>
      </button>
    </section>
  );
}
