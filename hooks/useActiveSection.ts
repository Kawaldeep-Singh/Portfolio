"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section ID is currently closest to the viewport reading zone.
 */
export function useActiveSection(sectionIds: string[], defaultId = "hero"): string {
  const [activeSection, setActiveSection] = useState<string>(defaultId);

  useEffect(() => {
    if (typeof window === "undefined" || sectionIds.length === 0) return;

    let observer: IntersectionObserver | null = null;
    let timer: NodeJS.Timeout | null = null;

    const setupObserver = () => {
      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) {
        timer = setTimeout(setupObserver, 250);
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (visible[0]?.target?.id) {
            setActiveSection(visible[0].target.id);
          }
        },
        {
          rootMargin: "-25% 0px -40% 0px",
          threshold: [0.1, 0.25, 0.5, 0.75],
        }
      );

      elements.forEach((el) => observer?.observe(el));
    };

    setupObserver();

    return () => {
      if (timer) clearTimeout(timer);
      observer?.disconnect();
    };
  }, [sectionIds]);

  return activeSection;
}
