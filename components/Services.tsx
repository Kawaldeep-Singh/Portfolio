"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cloud, Globe, Layers, Smartphone, Users, Workflow } from "lucide-react";
import { services, type ServiceItem } from "@/data/services";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BrandMark } from "@/components/BrandMark";

const ICON_MAP: Record<ServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  layers: Layers,
  globe: Globe,
  smartphone: Smartphone,
  cloud: Cloud,
  workflow: Workflow,
  users: Users,
};

const SERVICE_ACCENTS = [
  {
    iconBox: "border-brand/25 bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white",
    cardHover: "hover:border-brand/60 hover:shadow-brand-glow",
  },
  {
    iconBox: "border-accent-emerald/25 bg-accent-emerald/10 text-accent-emerald group-hover:bg-accent-emerald group-hover:text-white",
    cardHover: "hover:border-accent-emerald/60 hover:shadow-emerald-glow",
  },
  {
    iconBox: "border-accent-amber/25 bg-accent-amber/10 text-accent-amber group-hover:bg-accent-amber group-hover:text-white",
    cardHover: "hover:border-accent-amber/60 hover:shadow-amber-glow",
  },
  {
    iconBox: "border-accent-navy/25 bg-accent-navy/10 text-accent-navy group-hover:bg-accent-navy group-hover:text-white",
    cardHover: "hover:border-accent-navy/60 hover:shadow-navy-glow",
  },
  {
    iconBox: "border-brand/25 bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white",
    cardHover: "hover:border-brand/60 hover:shadow-brand-glow",
  },
  {
    iconBox: "border-accent-amber/25 bg-accent-amber/10 text-accent-amber group-hover:bg-accent-amber group-hover:text-white",
    cardHover: "hover:border-accent-amber/60 hover:shadow-amber-glow",
  },
];

/**
 * Section 6 (Light Mint-Ivory): Capabilities / Services grid aligned to `w-[88%] max-w-7xl mx-auto`
 * with coordinated solid accent icon badges and hover glows.
 */
export function Services() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="bg-dot-pattern-light relative border-y border-light-border bg-light-bg py-20 text-light-ink sm:py-24"
    >
      <div className="mx-auto w-[88%] max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-light-border bg-light-surface px-3.5 py-1 shadow-sm">
              <BrandMark size="sm" />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-deep">
                05 // Capabilities
              </p>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-light-ink sm:text-5xl">
              What I <span className="text-brand">Deliver</span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-light-muted sm:text-base">
            End-to-end engineering, cloud DevOps, and technical leadership tailored for fast-moving product teams.
          </p>
        </div>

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
                className={`group relative overflow-hidden rounded-3xl border border-light-border bg-light-surface p-7 shadow-card-soft transition-all duration-300 ${accent.cardHover}`}
              >
                <div className="mb-6 flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-110 ${accent.iconBox}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-light-muted">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-light-ink">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-light-muted">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-light-border bg-light-bg px-3 py-1 font-mono text-[11px] font-medium text-light-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
