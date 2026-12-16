"use client";

import React, { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { skillLayers } from "@/data/skills";
import { sceneState } from "@/components/canvas/sceneState";
import { useScrollTo } from "@/components/SmoothScrollProvider";
import { cn } from "@/lib/utils";

/**
 * Pinned section: the city has become a six-layer stack, and scrolling (or
 * clicking) pulls out one layer at a time with the tools that belong to it.
 */
export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const scrollTo = useScrollTo();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(skillLayers.length - 1, Math.floor(p * skillLayers.length));
    sceneState.layer = next;
    setActive(next);
  });

  const jump = (index: number) => {
    const el = ref.current;
    if (!el) return;
    const travel = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollTo(top + travel * ((index + 0.5) / skillLayers.length));
  };

  return (
    <section ref={ref} id="skills" data-stage className="relative h-[460vh]">
      <div className="wrap sticky top-0 flex h-[100svh] flex-col justify-end pb-8 side:justify-center side:pb-0">
        <div className="side:w-[42%]">
          <h2 className="wide text-title side:text-[clamp(2rem,3.4vw,3.5rem)] side:leading-[1.05]">
            Every layer of the stack, by one developer
          </h2>

          <ul className="mt-5 md:mt-10">
            {skillLayers.map((layer, i) => {
              const on = i === active;
              return (
                <li key={layer.label} className="border-t border-ink/15 last:border-b">
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-current={on ? "true" : undefined}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-3 py-1.5 text-left text-lg font-semibold transition-colors duration-300 md:py-2.5 md:text-2xl",
                      on ? "text-pine" : "text-ink-soft hover:text-ink"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn("h-3 bg-gold transition-[width] duration-500 ease-out", on ? "w-8" : "w-0")}
                    />
                    <span className={cn("transition-transform duration-500 ease-out", !on && "-translate-x-3")}>
                      {layer.label}
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                      on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <p className="overflow-hidden text-base leading-relaxed md:text-lg">
                      <span className="block pb-4">{layer.items.join(", ")}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
