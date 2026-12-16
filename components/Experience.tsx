"use client";

import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { experiences, type ExperienceItem } from "@/data/experience";
import { RiseText, Settle } from "@/components/Motion";

/** One role. The company stays in view while its details scroll, and the rule above draws itself. */
function Role({ exp }: { exp: ExperienceItem }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.25"] });

  return (
    <article
      ref={ref}
      className="relative grid gap-8 pb-16 pt-10 last:pb-0 md:grid-cols-12 md:gap-10 md:pb-24 md:pt-14 md:last:pb-0 lg:gap-16"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-pine"
      />

      <div className="md:col-span-5">
        <div className="md:sticky md:top-28">
          <h3 className="wide text-title">{exp.company}</h3>
          <p className="mt-3 font-semibold text-pine">{exp.role}</p>
          <p className="mt-1 text-ink-soft">
            {exp.period.replace(" - ", " – ")}, {exp.location}
          </p>
        </div>
      </div>

      <div className="md:col-span-7">
        <Settle>
          <p className="text-lead">{exp.summary}</p>
        </Settle>
        <ul className="mt-8 space-y-4">
          {exp.achievements.map((item) => (
            <li key={item}>
              <Settle className="flex gap-4 text-ink-soft">
                <span aria-hidden="true" className="mt-[0.45em] h-2.5 w-2.5 shrink-0 bg-gold" />
                <span className="max-w-[65ch] leading-relaxed">{item}</span>
              </Settle>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[65ch] text-ink-soft">
          <span className="font-semibold text-ink">Worked with: </span>
          {exp.tech.join(", ")}
        </p>
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <section id="experience" className="bg-sheet pt-section">
      <div className="wrap">
        <RiseText text="Where I’ve worked" className="wide text-display" />
        <div className="mt-block">
          {experiences.map((exp) => (
            <Role key={exp.id} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}
