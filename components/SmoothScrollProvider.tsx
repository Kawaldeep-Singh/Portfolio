"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

type ScrollTarget = string | number;

const SmoothScrollContext = createContext<(target: ScrollTarget) => void>(() => {});

/** Lenis smooth scrolling plus a global "respect reduced motion" setting for Framer Motion. */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
    lenisRef.current = lenis;

    let raf = requestAnimationFrame(function tick(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: ScrollTarget) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.4, force: true });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target });
    } else {
      document.querySelector(target)?.scrollIntoView();
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={scrollTo}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SmoothScrollContext.Provider>
  );
}

export const useScrollTo = () => useContext(SmoothScrollContext);
