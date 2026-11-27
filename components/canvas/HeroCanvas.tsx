"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const ThreeCanvas = dynamic(
  async () => {
    const [{ Canvas }, { HeroScene }] = await Promise.all([
      import("@react-three/fiber"),
      import("@/components/canvas/HeroScene"),
    ]);

    return function HeroCanvasInner({ isMobile }: { isMobile: boolean }) {
      return (
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 5.4], fov: 48 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <HeroScene isMobile={isMobile} />
        </Canvas>
      );
    };
  },
  {
    ssr: false,
    loading: () => <div className="h-full w-full bg-transparent" />,
  }
);

/**
 * Lazy-loaded Three.js hero backdrop for dark obsidian theme.
 */
export function HeroCanvas() {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 768px)");

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute right-12 top-24 h-72 w-72 rounded-full bg-brand/10 blur-[140px]" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <ThreeCanvas isMobile={isMobile} />
    </div>
  );
}
