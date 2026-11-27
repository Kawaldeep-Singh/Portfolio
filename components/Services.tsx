"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Cloud, Globe, Layers, Smartphone, Users, Workflow } from "lucide-react";
import { services, type ServiceItem } from "@/data/services";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ICON_MAP: Record<ServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  layers: Layers,
  globe: Globe,
  smartphone: Smartphone,
  cloud: Cloud,
  workflow: Workflow,
  users: Users,
};

/**
 * Services / What I Do grid with glassmorphism cards and GSAP scroll reveals.
 */
export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="services" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-500 dark:text-cyan-400">
              05 // Capabilities
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
              What I{" "}
              <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
                Deliver
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
            End-to-end engineering, cloud DevOps, and technical leadership tailored for fast-moving product teams.
          </p>
        </div>

        <div className="services-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.id}
                whileHover={reducedMotion ? undefined : { y: -6 }}
                data-cursor="hover"
                className="service-card group relative overflow-hidden rounded-3xl border border-black/10 bg-white/75 p-7 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:shadow-[0_0_40px_rgba(34,211,238,0.14)] dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-600/20 to-cyan-500/20 text-cyan-500 transition-transform duration-300 group-hover:scale-110 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-zinc-400">0{idx + 1}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/10 bg-black/5 px-3 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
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
