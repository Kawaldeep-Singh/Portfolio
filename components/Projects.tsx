"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MagneticButton } from "@/components/MagneticButton";

function ProjectCard({
  project,
  index,
  reducedMotion,
}: {
  project: ProjectItem;
  index: number;
  reducedMotion: boolean;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = -((e.clientY - rect.top) / rect.height - 0.5) * 8;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    setTilt({ x: rx, y: ry });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      data-cursor="hover"
      style={{
        perspective: "1200px",
      }}
      className="project-card w-full shrink-0 lg:w-[540px] xl:w-[580px]"
    >
      <div
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-black/10 bg-white/80 backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-cyan-400/50 hover:shadow-[0_0_50px_rgba(124,58,237,0.18)] dark:border-white/10 dark:bg-white/[0.03]"
      >
        {/* Image Preview */}
        <div className="relative aspect-[16/9.5] w-full overflow-hidden bg-zinc-900">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 1024px) 100vw, 580px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/25 to-transparent" />

          <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
            <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
              0{index + 1} // {project.category}
            </span>

            {project.isLive && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/20 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Live
              </span>
            )}
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="font-display text-2xl font-bold text-white">
              {project.title}
            </h3>
            <p className="text-xs font-medium text-cyan-300">{project.tagline}</p>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {project.description}
            </p>

            <ul className="space-y-1.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400"
                >
                  <Layers className="h-3.5 w-3.5 shrink-0 text-violet-500 dark:text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-black/10 bg-black/5 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-black/10 pt-4 dark:border-white/10">
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                Production Build
              </span>

              <MagneticButton
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(34,211,238,0.28)] transition hover:brightness-110"
              >
                <span>Visit Site</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Featured Projects section with GSAP ScrollTrigger pinned horizontal scroll on desktop
 * and responsive vertical layout on mobile/reduced-motion.
 */
export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isDesktop || reducedMotion || !sectionRef.current || !trackRef.current) {
      return;
    }

    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isDesktop, reducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden py-24 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto mb-10 flex w-full max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-500 dark:text-cyan-400">
            04 // Selected Work
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>

        <p className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <span>{projects.length} Production Platforms</span>
          <ArrowUpRight className="h-4 w-4 text-cyan-400" />
          <span className="hidden lg:inline">Scroll to explore horizontally</span>
        </p>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:mx-0 lg:flex lg:max-w-none lg:flex-row lg:gap-8 lg:px-12"
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </section>
  );
}
