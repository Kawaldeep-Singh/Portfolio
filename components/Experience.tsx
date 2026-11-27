"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BrandMark } from "@/components/BrandMark";

const COMPANY_ACCENTS = [
  {
    node: "border-brand bg-brand shadow-brand-glow",
    companyText: "text-brand",
    checkText: "text-brand",
    hover: "hover:border-brand/60 hover:shadow-brand-glow",
  },
  {
    node: "border-accent-emerald bg-light-surface",
    companyText: "text-accent-emerald",
    checkText: "text-accent-emerald",
    hover: "hover:border-accent-emerald/60 hover:shadow-emerald-glow",
  },
  {
    node: "border-accent-amber bg-light-surface",
    companyText: "text-accent-amber",
    checkText: "text-accent-amber",
    hover: "hover:border-accent-amber/60 hover:shadow-amber-glow",
  },
];

/**
 * Section 4 (Light Mint-Ivory): Vertical career timeline aligned to `w-[88%] max-w-7xl mx-auto`
 * with a solid Emerald GSAP ScrollTrigger spine.
 */
export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-wrapper",
            start: "top 80%",
            end: "bottom 75%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="bg-dot-pattern-light relative border-y border-light-border bg-light-bg py-20 text-light-ink sm:py-24"
    >
      <div className="mx-auto w-[88%] max-w-7xl">
        <div className="mb-12 space-y-3">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-light-border bg-light-surface px-3.5 py-1 shadow-sm">
            <BrandMark size="sm" />
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-deep">
              03 // Career Journey
            </p>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-light-ink sm:text-5xl">
            Experience &amp; <span className="text-brand">Leadership</span>
          </h2>
        </div>

        <div className="timeline-wrapper relative pl-6 sm:pl-12">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-[2px] bg-light-border sm:left-4"
          />
          {/* Solid Emerald animated scroll rail */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transform: reducedMotion ? "scaleY(1)" : undefined }}
            className="absolute bottom-2 left-2 top-2 w-[2px] origin-top bg-brand shadow-brand-glow sm:left-4"
          />

          <div className="space-y-6 sm:space-y-8">
            {experiences.map((exp, idx) => {
              const style = COMPANY_ACCENTS[idx % COMPANY_ACCENTS.length];
              return (
                <motion.article
                  key={exp.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  data-cursor="hover"
                  className={`timeline-item group relative rounded-2xl border border-light-border bg-light-surface p-4 shadow-card-soft transition-all duration-300 sm:rounded-3xl sm:p-8 ${style.hover}`}
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[23px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[41px] sm:top-8 sm:h-5 sm:w-5 ${style.node}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${
                        exp.current ? "bg-white" : "bg-brand"
                      }`}
                    />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-light-border pb-3.5 sm:gap-4 sm:pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                        <h3 className="font-display text-lg font-bold text-light-ink sm:text-2xl">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand sm:px-2.5 sm:text-[11px]">
                            Current
                          </span>
                        )}
                      </div>
                      <p className={`flex items-center gap-1.5 text-xs font-semibold sm:text-sm sm:gap-2 ${style.companyText}`}>
                        <Building2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 font-mono text-[11px] text-light-muted sm:gap-2.5 sm:text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-light-border bg-light-bg px-2.5 py-0.5 sm:px-3 sm:py-1">
                        <Calendar className="h-3 w-3 text-brand sm:h-3.5 sm:w-3.5" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-light-border bg-light-bg px-2.5 py-0.5 sm:px-3 sm:py-1">
                        <MapPin className="h-3 w-3 text-brand sm:h-3.5 sm:w-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-light-muted sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.achievements.map((bullet, bulletIdx) => (
                      <li
                        key={bulletIdx}
                        className="flex items-start gap-2.5 text-sm text-light-ink"
                      >
                        <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${style.checkText}`} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-light-border bg-light-bg px-3 py-1 font-mono text-[11px] font-medium text-light-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
