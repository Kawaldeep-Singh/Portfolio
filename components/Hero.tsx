"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/data/site";
import { useScrollTo } from "@/components/SmoothScrollProvider";
import { RiseText, Settle } from "@/components/Motion";

/** Opening view: the block city fills the upper part, the name closes the page at the bottom. */
export function Hero() {
  const scrollTo = useScrollTo();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Clear the stage before the city comes apart.
  const opacity = useTransform(scrollYProgress, [0.12, 0.42], [1, 0]);

  return (
    <section ref={ref} id="hero" data-stage>
      <motion.div
        style={{ opacity }}
        className="wrap flex min-h-[100svh] flex-col justify-end pb-8 pt-[52svh] sm:pb-12"
      >
        <RiseText
          as="h1"
          text={siteConfig.name}
          delay={0.5}
          className="wide text-[clamp(2.75rem,13vw,4.5rem)] leading-[0.95] tracking-[-0.04em] md:whitespace-nowrap md:text-[min(8.4vw,8.6rem)]"
        />

        <Settle
          delay={0.9}
          className="mt-6 flex flex-col gap-7 md:mt-8 md:flex-row md:items-end md:justify-between md:gap-12"
        >
          <p className="max-w-[34rem] text-lead text-ink-soft">
            Full stack developer and team lead in Gurgaon with {siteConfig.yearsOfExperience}+ years of
            experience. I build web platforms and mobile apps, and run the cloud they live on.
          </p>
          <div className="flex flex-wrap gap-3 md:shrink-0 md:flex-nowrap">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#projects");
              }}
              className="btn-pine"
            >
              See my work
            </a>
            <a href={siteConfig.cvPath} download className="btn-line">
              Download CV
            </a>
          </div>
        </Settle>
      </motion.div>
    </section>
  );
}
