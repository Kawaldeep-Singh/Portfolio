"use client";

import React, { useEffect, useRef } from "react";
import { Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Vertical career timeline with a GSAP ScrollTrigger spine that draws progressively on scroll.
 */
export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-wrapper",
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );

      gsap.from(".timeline-item", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".timeline-wrapper",
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-500 dark:text-cyan-400">
            03 // Career Journey
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            Experience &amp;{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              Leadership
            </span>
          </h2>
        </div>

        <div className="timeline-wrapper relative pl-8 sm:pl-12">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-black/10 dark:bg-white/10 sm:left-4"
          />
          {/* Animated neon progress rail */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-gradient-to-b from-violet-500 via-fuchsia-400 to-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.65)] sm:left-4"
          />

          <div className="space-y-10">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                data-cursor="hover"
                className="timeline-item group relative rounded-3xl border border-black/10 bg-white/75 p-6 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_0_36px_rgba(124,58,237,0.14)] dark:border-white/10 dark:bg-white/[0.03] sm:p-8"
              >
                {/* Timeline node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-[41px] ${
                    exp.current
                      ? "border-cyan-300 bg-violet-600 shadow-[0_0_20px_rgba(34,211,238,0.8)]"
                      : "border-violet-400 bg-white dark:bg-[#050505]"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-violet-600 dark:text-cyan-300">
                      <Building2 className="h-4 w-4" />
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-black/5 px-3 py-1 dark:border-white/10 dark:bg-white/5">
                      <Calendar className="h-3.5 w-3.5 text-violet-500" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-black/5 px-3 py-1 dark:border-white/10 dark:bg-white/5">
                      <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {exp.achievements.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500 dark:text-cyan-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-medium text-violet-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
