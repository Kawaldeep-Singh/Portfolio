"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Award, Briefcase, Cloud, Code2, GraduationCap, MapPin } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { siteConfig } from "@/data/site";

interface StatCard {
  label: string;
  target?: number;
  suffix?: string;
  staticValue?: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STATS: StatCard[] = [
  {
    label: "Years Experience",
    target: 2,
    suffix: "+",
    sublabel: "Production Engineering",
    icon: Briefcase,
  },
  {
    label: "Projects Shipped",
    target: 10,
    suffix: "+",
    sublabel: "Web, Mobile & CRM",
    icon: Code2,
  },
  {
    label: "Live Platforms",
    target: 6,
    suffix: "+",
    sublabel: "Active in Production",
    icon: Award,
  },
  {
    label: "AWS Infra Level",
    staticValue: "AWS",
    sublabel: "Certified-level Infra",
    icon: Cloud,
  },
];

const BIO_LINES = [
  "Full Stack Developer & Team Lead with 2+ years of experience building, deploying, and maintaining production-grade web applications using the MERN Stack, Next.js, PHP/Laravel, AWS, Docker, and CI/CD.",
  "Experienced in end-to-end development, cloud deployment, performance optimization, and leading development teams from architecture to zero-downtime releases.",
];

/**
 * About section featuring portrait + line-by-line scroll reveal bio,
 * animated counters, and education credentials.
 */
export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".about-line", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-copy",
          start: "top 80%",
          once: true,
        },
      });

      const counters = sectionRef.current?.querySelectorAll<HTMLElement>(".counter-num");
      counters?.forEach((el) => {
        const target = Number(el.dataset.target || "0");
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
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
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-500 dark:text-cyan-400">
            01 // About Me
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            Engineering reliable software{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              at production scale.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Photo */}
          <div className="lg:col-span-5">
            <div
              data-cursor="hover"
              className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white/60 p-3 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl">
                <Image
                  src={siteConfig.profileImage}
                  alt="Kawaldeep Singh portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 backdrop-blur-md">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    {siteConfig.location}
                  </span>
                  <span className="rounded-full border border-violet-400/40 bg-violet-500/20 px-3 py-1.5 font-mono text-[11px] text-violet-200 backdrop-blur-md">
                    Team Lead
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio & Education */}
          <div className="about-copy space-y-8 lg:col-span-7">
            <div className="space-y-5">
              {BIO_LINES.map((line, i) => (
                <p
                  key={i}
                  className="about-line text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-lg"
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Education card */}
            <div className="about-line rounded-2xl border border-black/10 bg-white/70 p-5 backdrop-blur-xl transition hover:border-violet-500/40 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/20 to-cyan-500/20 text-cyan-500 dark:text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-violet-500 dark:text-violet-400">
                    Education
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-zinc-950 dark:text-white">
                    {siteConfig.education.degree}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {siteConfig.education.institution}
                  </p>
                </div>
              </div>
            </div>

            {/* Animated Counters */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    data-cursor="hover"
                    className="about-line group rounded-2xl border border-black/10 bg-white/70 p-4 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_0_28px_rgba(34,211,238,0.16)] dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <Icon className="mb-3 h-4 w-4 text-violet-500 transition-colors group-hover:text-cyan-400 dark:text-cyan-400" />
                    {stat.target !== undefined ? (
                      <p
                        className="counter-num font-display text-2xl font-bold text-zinc-950 dark:text-white sm:text-3xl"
                        data-target={stat.target}
                        data-suffix={stat.suffix}
                      >
                        {stat.target}
                        {stat.suffix}
                      </p>
                    ) : (
                      <p className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text font-display text-2xl font-bold text-transparent sm:text-3xl">
                        {stat.staticValue}
                      </p>
                    )}
                    <p className="mt-1 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                      {stat.label}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {stat.sublabel}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
