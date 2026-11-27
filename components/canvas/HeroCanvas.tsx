"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useTheme } from "@/components/ThemeProvider";

const ThreeCanvas = dynamic(
  async () => {
    const [{ Canvas }, { HeroScene }] = await Promise.all([
      import("@react-three/fiber"),
      import("@/components/canvas/HeroScene"),
    ]);

    return function HeroCanvasInner({
      isMobile,
      isDark,
    }: {
      isMobile: boolean;
      isDark: boolean;
    }) {
      return (
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 5.4], fov: 48 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <HeroScene isMobile={isMobile} isDark={isDark} />
        </Canvas>
      );
    };
  },
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-[radial-gradient(circle_at_55%_45%,rgba(124,58,237,0.22),rgba(34,211,238,0.08)_45%,transparent_72%)]" />
    ),
  }
);

/**
 * Lazy-loaded Three.js hero backdrop that automatically simplifies on mobile
 * and falls back to a lightweight gradient mesh when `prefers-reduced-motion` is enabled.
 */
export function HeroCanvas() {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const { theme } = useTheme();

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(124,58,237,0.22),rgba(34,211,238,0.1)_42%,transparent_70%)]"
      />
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <ThreeCanvas isMobile={isMobile} isDark={theme === "dark"} />
    </div>
  );
}
