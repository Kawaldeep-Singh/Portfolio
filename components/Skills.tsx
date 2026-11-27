"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { marqueeSkills, skillCategories } from "@/data/skills";
import { SkillSphere } from "@/components/SkillSphere";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Skills section combining an interactive 3D rotating skill sphere,
 * an infinite dual-direction tech marquee, and categorized glass cards with animated bars.
 */
export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".skill-card", {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 80%",
          once: true,
        },
      });

      const bars = sectionRef.current?.querySelectorAll<HTMLElement>(".skill-bar-fill");
      bars?.forEach((bar) => {
        const level = bar.dataset.level || "85";
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: `${level}%`,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const marqueeLoop = [...marqueeSkills, ...marqueeSkills];

  return (
    <section id="skills" ref={sectionRef} className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-500 dark:text-cyan-400">
              02 // Technical Arsenal
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
              Full-stack mastery from{" "}
              <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
                pixel to cloud edge.
              </span>
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Battle-tested across MERN, Next.js, Laravel, React Native, AWS infrastructure,
              and automated Docker + GitHub Actions deployment pipelines.
            </p>
          </div>

          <div className="lg:col-span-5">
            <SkillSphere />
          </div>
        </div>

        {/* Infinite Tech Marquee */}
        <div className="relative mb-14 overflow-hidden rounded-2xl border border-black/10 bg-white/60 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.02]">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent dark:from-[#050505]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent dark:from-[#050505]" />

          <div className={`flex w-max gap-3 ${reducedMotion ? "" : "animate-marquee"}`}>
            {marqueeLoop.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-1.5 font-mono text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
              >
                <Cpu className="h-3.5 w-3.5 text-cyan-400" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Categorized Glass Cards */}
        <div className="skills-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              data-cursor="hover"
              className="skill-card group relative overflow-hidden rounded-3xl border border-black/10 bg-white/75 p-6 backdrop-blur-xl transition-shadow duration-300 hover:border-cyan-400/40 hover:shadow-[0_0_40px_rgba(124,58,237,0.16)] dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div
                className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${category.accent} opacity-15 blur-2xl transition-opacity group-hover:opacity-30`}
              />

              <div className="mb-5 flex items-start justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {category.subtitle}
                  </p>
                </div>
                <span className="rounded-full border border-black/10 bg-black/5 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-cyan-300">
                  {category.skills.length} skills
                </span>
              </div>

              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-zinc-800 dark:text-zinc-200">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                      <div
                        data-level={skill.level}
                        style={{ width: reducedMotion ? `${skill.level}%` : undefined }}
                        className={`skill-bar-fill h-full rounded-full bg-gradient-to-r ${category.accent}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
