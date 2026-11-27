"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Globe,
  LayoutDashboard,
  MessageCircle,
  MessageSquare,
  Smartphone,
  Zap,
} from "lucide-react";
import { freelancePerks, services, type ServiceItem } from "@/data/services";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BrandMark } from "@/components/BrandMark";
import { MagneticButton } from "@/components/MagneticButton";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

const ICON_MAP: Record<ServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  smartphone: Smartphone,
  layout: LayoutDashboard,
  zap: Zap,
  message: MessageSquare,
  cloud: Cloud,
};

const SERVICE_ACCENTS = [
  {
    iconBox: "border-brand/25 bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white",
    cardHover: "hover:border-brand/60 hover:shadow-brand-glow",
    badge: "border-brand/25 bg-brand/10 text-brand-deep",
  },
  {
    iconBox: "border-accent-emerald/25 bg-accent-emerald/10 text-accent-emerald group-hover:bg-accent-emerald group-hover:text-white",
    cardHover: "hover:border-accent-emerald/60 hover:shadow-emerald-glow",
    badge: "border-accent-emerald/25 bg-accent-emerald/10 text-accent-emerald",
  },
  {
    iconBox: "border-accent-amber/25 bg-accent-amber/10 text-accent-amber group-hover:bg-accent-amber group-hover:text-white",
    cardHover: "hover:border-accent-amber/60 hover:shadow-amber-glow",
    badge: "border-accent-amber/25 bg-accent-amber/10 text-accent-amber",
  },
  {
    iconBox: "border-brand/25 bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white",
    cardHover: "hover:border-brand/60 hover:shadow-brand-glow",
    badge: "border-brand/25 bg-brand/10 text-brand-deep",
  },
  {
    iconBox: "border-accent-emerald/25 bg-accent-emerald/10 text-accent-emerald group-hover:bg-accent-emerald group-hover:text-white",
    cardHover: "hover:border-accent-emerald/60 hover:shadow-emerald-glow",
    badge: "border-accent-emerald/25 bg-accent-emerald/10 text-accent-emerald",
  },
  {
    iconBox: "border-accent-amber/25 bg-accent-amber/10 text-accent-amber group-hover:bg-accent-amber group-hover:text-white",
    cardHover: "hover:border-accent-amber/60 hover:shadow-amber-glow",
    badge: "border-accent-amber/25 bg-accent-amber/10 text-accent-amber",
  },
];

/**
 * Section 5 (Light Mint-Ivory): Freelance & Custom Engineering Solutions
 * Aligned to `w-[88%] max-w-7xl mx-auto` with high-converting freelance service cards,
 * deliverables breakdown, and direct WhatsApp / contact actions.
 */
export function Services() {
  const reducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="services"
      className="bg-dot-pattern-light relative border-y border-light-border bg-light-bg py-20 text-light-ink sm:py-24"
    >
      <div className="mx-auto w-[88%] max-w-7xl space-y-16">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-light-border bg-light-surface px-3.5 py-1 shadow-sm">
              <BrandMark size="sm" />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-deep">
                05 // Freelance &amp; Custom Engineering
              </p>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-light-ink sm:text-5xl">
              Available for <span className="text-brand">Freelance</span> &amp; Projects
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-light-muted sm:text-base">
            Need a high-converting website, mobile app, custom CRM, or automated WhatsApp
            pipeline? Hire me directly for fast, production-grade delivery.
          </p>
        </div>

        {/* 6 Core Freelance Solutions Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            const accent = SERVICE_ACCENTS[idx % SERVICE_ACCENTS.length];

            return (
              <motion.div
                key={service.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={reducedMotion ? undefined : { y: -6 }}
                data-cursor="hover"
                className={`group relative flex flex-col justify-between rounded-3xl border border-light-border bg-light-surface p-5 shadow-card-soft transition-all duration-300 sm:p-7 ${accent.cardHover}`}
              >
                <div>
                  {/* Top Row: Icon + Category Badge */}
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-110 ${accent.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${accent.badge}`}
                    >
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display text-lg font-bold text-light-ink group-hover:text-brand transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-light-muted sm:text-sm">
                    {service.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="mt-5 space-y-1.5 rounded-xl border border-light-border bg-light-bg p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-light-muted">
                      What You Get
                    </p>
                    <ul className="space-y-1">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-light-ink"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Chips + Inquire CTA */}
                <div className="mt-6 border-t border-light-border pt-4">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-light-border bg-light-bg px-2 py-0.5 font-mono text-[10px] font-medium text-light-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollTo("#contact")}
                    className="flex w-full items-center justify-between rounded-xl border border-light-border bg-light-bg px-4 py-2.5 text-xs font-semibold text-light-ink transition-colors hover:border-brand hover:bg-brand hover:text-white"
                  >
                    <span>Hire for this service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* High-Converting Freelance Action Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-dark-surface p-5 text-dark-ink shadow-brand-glow sm:p-10">
          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2.5 sm:space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-emerald/40 bg-accent-emerald/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-accent-emerald sm:gap-2 sm:px-3 sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent-emerald" />
                Available for New Freelance Contracts
              </span>
              <h3 className="font-display text-xl font-bold tracking-tight text-dark-ink sm:text-3xl">
                Have a project or product idea?{" "}
                <span className="text-brand-bright">Let&apos;s build it together.</span>
              </h3>
              <p className="text-xs leading-relaxed text-dark-muted sm:text-base">
                Whether you need a full application from scratch, a mobile app, CRM, or custom
                API integrations, I deliver fast turnaround with direct developer communication.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <MagneticButton
                href="https://wa.me/919053608395?text=Hi%20Kawaldeep,%20I%20have%20a%20freelance%20project%20requirement%20(Website/App/CRM/Automation)."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full justify-center gap-2 rounded-full bg-accent-emerald px-6 py-3.5 text-sm font-semibold text-white shadow-emerald-glow transition hover:opacity-95 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={() => scrollTo("#contact")}
                className="w-full justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-brand-glow transition hover:bg-brand-deep sm:w-auto"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          {/* 4 Guarantees Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-dark-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {freelancePerks.map((perk) => (
              <div key={perk.title} className="space-y-1">
                <p className="font-display text-sm font-bold text-dark-ink">
                  {perk.title}
                </p>
                <p className="text-xs text-dark-muted leading-relaxed">
                  {perk.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
