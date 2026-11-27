"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Globe,
  GraduationCap,
  MapPin,
  Users,
} from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { siteConfig } from "@/data/site";
import { BrandMark } from "@/components/BrandMark";

interface StatCard {
  label: string;
  target: number;
  suffix: string;
  sublabel: string;
  iconBg: string;
  iconText: string;
  hoverBorder: string;
  hoverShadow: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STATS: StatCard[] = [
  {
    label: "Years Experience",
    target: 2,
    suffix: "+",
    sublabel: "Production Engineering",
    iconBg: "bg-brand/10",
    iconText: "text-brand",
    hoverBorder: "hover:border-brand/60",
    hoverShadow: "hover:shadow-brand-glow",
    icon: Briefcase,
  },
  {
    label: "Live Platforms",
    target: 10,
    suffix: "+",
    sublabel: "Active in Production",
    iconBg: "bg-accent-emerald/10",
    iconText: "text-accent-emerald",
    hoverBorder: "hover:border-accent-emerald/60",
    hoverShadow: "hover:shadow-emerald-glow",
    icon: Globe,
  },
  {
    label: "Companies",
    target: 3,
    suffix: "",
    sublabel: "Full Stack Delivery",
    iconBg: "bg-accent-amber/10",
    iconText: "text-accent-amber",
    hoverBorder: "hover:border-accent-amber/60",
    hoverShadow: "hover:shadow-amber-glow",
    icon: Building2,
  },
  {
    label: "Team Led",
    target: 1,
    suffix: "",
    sublabel: "Mentoring & Code Reviews",
    iconBg: "bg-accent-navy/10",
    iconText: "text-accent-navy",
    hoverBorder: "hover:border-accent-navy/60",
    hoverShadow: "hover:shadow-navy-glow",
    icon: Users,
  },
];

const CORE_STRENGTHS = [
  "End-to-end MERN & Next.js architecture with technical SEO",
  "Secure REST/GraphQL APIs, RBAC & MongoDB aggregation pipelines",
  "AWS cloud deployments (EC2, S3, CloudFront, Lambda, Route 53, ELB)",
  "Docker containers, GitHub Actions CI/CD & Nginx production ops",
];

/**
 * Section 2 (Light Mint-Ivory): About section aligned to `w-[88%] max-w-7xl mx-auto`
 * with structured credentials card, executive bio, and multi-accent metric cards.
 */
export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const counters = sectionRef.current?.querySelectorAll<HTMLElement>(".counter-num");
      counters?.forEach((el) => {
        const target = Number(el.dataset.target || "0");
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-dot-pattern-light relative border-y border-light-border bg-light-bg py-20 text-light-ink sm:py-24"
    >
      <div className="mx-auto w-[88%] max-w-7xl">
        <div className="mb-12 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-light-border bg-light-surface px-3.5 py-1 shadow-sm">
            <BrandMark size="sm" />
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-deep">
              01 // About Me
            </p>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-light-ink sm:text-5xl">
            Engineering reliable software{" "}
            <span className="text-brand">at production scale</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Authentic Portrait & Verified Credentials Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            data-cursor="hover"
            className="rounded-3xl border border-light-border bg-light-surface p-5 shadow-card-soft transition-all duration-300 hover:border-brand/50 hover:shadow-brand-glow sm:p-7 lg:col-span-5"
          >
            {/* Portrait Image Frame */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-light-border bg-light-bg shadow-sm">
              <Image
                src={siteConfig.profileImage}
                alt={`${siteConfig.name} - ${siteConfig.role}`}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                priority
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
              />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-1.5 rounded-xl border border-light-border/80 bg-light-surface/95 px-3 py-2 shadow-sm backdrop-blur-md sm:bottom-3 sm:left-3 sm:right-3 sm:px-3.5 sm:py-2.5">
                <div>
                  <p className="font-display text-xs font-bold text-light-ink sm:text-sm">
                    {siteConfig.name}
                  </p>
                  <p className="text-[11px] font-semibold text-brand sm:text-xs">
                    {siteConfig.role}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-light-border bg-light-bg px-2 py-0.5 text-[10px] font-semibold text-light-ink sm:px-2.5 sm:py-1 sm:text-[11px]">
                  <MapPin className="h-3 w-3 text-brand" />
                  {siteConfig.location}
                </span>
              </div>
            </div>

            {/* Core Strengths */}
            <div className="mt-6 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-light-muted">
                Core Engineering Focus
              </p>
              <ul className="space-y-2.5">
                {CORE_STRENGTHS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-light-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Education */}
            <div className="mt-6 rounded-2xl border border-light-border bg-light-bg p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-amber/15 text-accent-amber">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-accent-amber">
                    Education
                  </p>
                  <h3 className="mt-0.5 font-display text-sm font-bold text-light-ink">
                    {siteConfig.education.degree}
                  </h3>
                  <p className="text-xs leading-relaxed text-light-muted">
                    {siteConfig.education.institution}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Bio & Animated Counters */}
          <div className="space-y-8 lg:col-span-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-3xl border border-light-border bg-light-surface p-6 shadow-card-soft sm:p-8"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-brand-deep">
                Executive Summary
              </p>
              <p className="mt-4 text-base leading-relaxed text-light-ink sm:text-lg">
                {siteConfig.summary}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-light-muted sm:text-base">
                From architecting SEO-optimized Next.js storefronts and React Native mobile apps
                to automating deployments with Docker, GitHub Actions, Nginx, and AWS services,
                I take full ownership of product quality, speed, and team velocity.
              </p>
            </motion.div>

            {/* 4 Animated Metric Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {STATS.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    whileHover={reducedMotion ? undefined : { y: -4 }}
                    data-cursor="hover"
                    className={`group rounded-2xl border border-light-border bg-light-surface p-3.5 shadow-card-soft transition-all duration-300 sm:p-5 ${stat.hoverBorder} ${stat.hoverShadow}`}
                  >
                    <div
                      className={`mb-2.5 flex h-8 w-8 items-center justify-center rounded-xl sm:mb-3 sm:h-9 sm:w-9 ${stat.iconBg} ${stat.iconText}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <p
                      className="counter-num font-display font-mono text-2xl font-bold tabular-nums text-light-ink sm:text-3xl"
                      data-target={stat.target}
                      data-suffix={stat.suffix}
                    >
                      {stat.target}
                      {stat.suffix}
                    </p>
                    <p className="mt-1 text-[11px] font-bold text-light-ink sm:text-xs">{stat.label}</p>
                    <p className="text-[10px] text-light-muted sm:text-[11px]">{stat.sublabel}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
