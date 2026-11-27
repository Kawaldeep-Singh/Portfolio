"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { siteConfig } from "@/data/site";
import { BrandMark } from "@/components/BrandMark";

/**
 * Dark obsidian preloader with the "K" monogram, name reveal,
 * and solid Emerald 0–100% progress bar.
 */
export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";

    const start = performance.now();
    const duration = 1000;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = "";
        }, 200);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="bg-dot-pattern-dark fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-dark-bg text-dark-ink"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6 px-6 text-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex h-24 w-24 items-center justify-center rounded-2xl border border-dark-border bg-dark-surface shadow-brand-glow"
            >
              <BrandMark size="lg" animated />
            </motion.div>

            <motion.div
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="space-y-1.5"
            >
              <p className="font-display text-2xl font-bold tracking-tight text-dark-ink sm:text-3xl">
                {siteConfig.name}
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-brand-bright">
                Full Stack Developer &bull; Team Lead
              </p>
            </motion.div>

            <div className="w-60 space-y-2 sm:w-72">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-dark-border">
                <div
                  className="h-full bg-brand transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-dark-muted">
                <span>LOADING_PORTFOLIO</span>
                <span className="tabular-nums font-semibold text-brand-bright">{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
