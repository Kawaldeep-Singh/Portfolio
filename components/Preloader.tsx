"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { siteConfig } from "@/data/site";

/**
 * Fullscreen animated preloader with monogram reveal and 0–100% progress counter.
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
    const duration = 1150;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = "";
        }, 220);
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
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[#050505] text-white"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.18),rgba(34,211,238,0.06)_45%,transparent_70%)]" />

          <div className="relative flex flex-col items-center gap-6 px-6 text-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/5 shadow-[0_0_50px_rgba(124,58,237,0.35)] backdrop-blur-xl"
            >
              <span className="bg-gradient-to-br from-violet-400 via-white to-cyan-300 bg-clip-text font-display text-3xl font-bold tracking-tight text-transparent">
                {siteConfig.shortName}
              </span>
            </motion.div>

            <motion.div
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="space-y-1"
            >
              <p className="font-display text-xl font-semibold tracking-wide text-white sm:text-2xl">
                {siteConfig.name}
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300/80">
                Full Stack Developer &bull; Team Lead
              </p>
            </motion.div>

            <div className="w-56 space-y-2 sm:w-72">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
                <span>INITIALIZING_ENV</span>
                <span className="tabular-nums text-cyan-300">{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
