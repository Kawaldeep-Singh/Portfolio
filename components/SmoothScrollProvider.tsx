"use client";

import React, { createContext, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

/**
 * Initializes Lenis smooth scrolling, syncs it with GSAP ScrollTrigger,
 * and refreshes ScrollTrigger automatically when document height changes.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsapRegistered();

    // Keep ScrollTrigger accurate after fonts, images, or dynamic sections settle
    let refreshRaf = 0;
    const scheduleRefresh = () => {
      cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const resizeObserver = new ResizeObserver(scheduleRefresh);
    resizeObserver.observe(document.body);
    window.addEventListener("load", scheduleRefresh);

    const lateRefreshTimer = setTimeout(scheduleRefresh, 1500);

    if (reducedMotion) {
      lenisRef.current = null;
      return () => {
        cancelAnimationFrame(refreshRaf);
        clearTimeout(lateRefreshTimer);
        resizeObserver.disconnect();
        window.removeEventListener("load", scheduleRefresh);
      };
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      cancelAnimationFrame(refreshRaf);
      clearTimeout(lateRefreshTimer);
      resizeObserver.disconnect();
      window.removeEventListener("load", scheduleRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollTo = (target: string | number | HTMLElement, offset = -72) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset });
      return;
    }

    if (typeof target === "string") {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: reducedMotion ? "auto" : "smooth" });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
