"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MagneticButton } from "@/components/MagneticButton";
import { BrandMark } from "@/components/BrandMark";

const CARD_ACCENTS = [
  { badge: "bg-brand/15 text-brand", hover: "hover:border-brand/60 hover:shadow-brand-glow" },
  { badge: "bg-accent-amber/15 text-accent-amber", hover: "hover:border-accent-amber/60 hover:shadow-amber-glow" },
  { badge: "bg-accent-emerald/15 text-accent-emerald", hover: "hover:border-accent-emerald/60 hover:shadow-emerald-glow" },
  { badge: "bg-brand/15 text-brand", hover: "hover:border-brand/60 hover:shadow-brand-glow" },
];

function ProjectCard({
  project,
  index,
  featured = false,
  reducedMotion,
}: {
  project: ProjectItem;
  index: number;
  featured?: boolean;
  reducedMotion: boolean;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = -((e.clientY - rect.top) / rect.height - 0.5) * 5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
    setTilt({ x: rx, y: ry });
  };

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      data-cursor="hover"
      style={{ perspective: "1200px" }}
      className={featured ? "md:col-span-2 lg:col-span-3" : ""}
    >
      <div
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
        className={`group flex h-full flex-col justify-between rounded-2xl border border-dark-border bg-dark-surface p-4 shadow-card-dark transition-[transform,border-color,box-shadow] duration-200 ease-out sm:p-5 ${accent.hover} ${
          featured ? "border-brand/40" : ""
        }`}
      >
        <div>
          {/* Top Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-border pb-3">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-md font-mono text-[10px] font-bold ${accent.badge}`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="rounded-full border border-dark-border bg-dark-bg px-2.5 py-0.5 font-mono text-[10px] font-medium text-dark-muted">
                {project.category}
              </span>
            </div>

            {project.isLive && (
              <span className="inline-flex items-center gap-1 rounded-full border border-accent-emerald/35 bg-accent-emerald/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent-emerald">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-emerald" />
                Live
              </span>
            )}
          </div>

          {/* Title & Description */}
          <div className={`mt-4 ${featured ? "grid gap-5 lg:grid-cols-12 lg:items-start" : "space-y-3"}`}>
            <div className={featured ? "space-y-2.5 lg:col-span-7" : "space-y-2"}>
              <div>
                <h3 className="font-display text-lg font-bold text-dark-ink transition-colors group-hover:text-brand-bright sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-amber">
                  {project.tagline}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-dark-muted sm:text-sm">
                {project.description}
              </p>
            </div>

            <div className={featured ? "lg:col-span-5" : ""}>
              <ul className="space-y-1.5 rounded-xl border border-dark-border bg-dark-bg p-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[11px] leading-relaxed text-dark-ink sm:text-xs"
                  >
                    <Layers className="mt-0.5 h-3 w-3 shrink-0 text-brand-bright" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer: Tech Chips + Visit Site */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dark-border pt-4">
          <div className="flex flex-wrap gap-1">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-dark-border bg-dark-bg px-2 py-0.5 font-mono text-[10px] font-medium text-dark-ink"
              >
                {tech}
              </span>
            ))}
          </div>

          <MagneticButton
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gap-1 rounded-full bg-brand px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-brand-glow transition hover:bg-brand-deep"
          >
            <span>Visit Site</span>
            <ExternalLink className="h-3 w-3" />
          </MagneticButton>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Section 5 (Dark Obsidian): Bento Projects showcase aligned to `w-[88%] max-w-7xl mx-auto`
 * with rich solid accents and zero images.
 */
export function Projects() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="bg-dot-pattern-dark relative overflow-hidden bg-dark-bg py-20 text-dark-ink sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-brand/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-[88%] max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-dark-border bg-dark-surface px-3.5 py-1 shadow-card-dark">
              <BrandMark size="sm" />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-bright">
                04 // Selected Work
              </p>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-dark-ink sm:text-5xl">
              Featured <span className="text-brand-bright">Projects</span>
            </h2>
          </div>

          <p className="flex items-center gap-2 font-mono text-xs text-dark-muted">
            <span>{projects.length} Production Platforms Shipped</span>
            <ArrowUpRight className="h-4 w-4 text-accent-amber" />
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              featured={index === 0}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
