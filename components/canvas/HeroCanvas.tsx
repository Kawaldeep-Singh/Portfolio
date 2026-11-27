"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

/**
 * Clean, lightweight, developer-focused 2D interactive hero background.
 * Features an architectural tech grid, interactive constellation particles,
 * and a smooth ambient spotlight following the cursor.
 * Replaces heavy/noisy 3D wireframes with a refined, professional look.
 */
export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  // Mouse coordinates for cursor light & particle interactions
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  const [mousePos, setMousePos] = useState<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseRef.current = { x, y, active: true };
      setMousePos({ x, y, active: true });
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000, active: false };
      setMousePos({ x: -1000, y: -1000, active: false });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove, { passive: true });
      container.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  // 2D Canvas Interactive Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    // Particle count: 24 on mobile, 48 on desktop (clean & calm)
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 22 : 44;
    const maxConnectDistance = isMobile ? 90 : 120;
    const mouseRadius = 130;

    const colors = [
      "#DF0E0E", // Crimson Brand
      "#DF0E0E",
      "#FFB300", // Warm Amber
      "#FFFFFF", // Clean White
    ];

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.4 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.35 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections between particles
      for (let i = 0; i < count; i++) {
        const p1 = particles[i];

        for (let j = i + 1; j < count; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxConnectDistance) {
            const lineAlpha = (1 - dist / maxConnectDistance) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(223, 14, 14, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Draw connections to mouse cursor
        if (mouseRef.current.active) {
          const mdx = p1.x - mouseRef.current.x;
          const mdy = p1.y - mouseRef.current.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mDist < mouseRadius) {
            const mAlpha = (1 - mDist / mouseRadius) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
            ctx.strokeStyle = `rgba(223, 14, 14, ${mAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Gentle push away from cursor
            const push = (1 - mDist / mouseRadius) * 0.4;
            p1.x += (mdx / mDist) * push;
            p1.y += (mdy / mDist) * push;
          }
        }

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.color;
        ctx.globalAlpha = p1.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;

        // Position update (unless reduced motion)
        if (!reducedMotion) {
          p1.x += p1.vx;
          p1.y += p1.vy;

          if (p1.x < 0) p1.x = width;
          else if (p1.x > width) p1.x = 0;
          if (p1.y < 0) p1.y = height;
          else if (p1.y > height) p1.y = 0;
        }
      }

      if (!reducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-auto absolute inset-0 overflow-hidden"
    >
      {/* 1. Architectural Clean SVG Grid with Intersection Crosshairs */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full stroke-white/[0.035]"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 35%, black 40%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 35%, black 40%, transparent 85%)",
        }}
      >
        <defs>
          <pattern
            id="hero-tech-grid"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <path d="M 56 0 L 0 0 0 56" fill="none" strokeWidth="1" />
            {/* Subtle red accent dot at each grid intersection */}
            <circle cx="56" cy="56" r="1.2" fill="#DF0E0E" fillOpacity="0.32" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" strokeWidth="0" fill="url(#hero-tech-grid)" />
      </svg>

      {/* 2. Interactive Smooth Cursor Spotlight (Follows mouse without lag) */}
      {mousePos.active && (
        <div
          className="pointer-events-none absolute h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/8 blur-[110px] transition-opacity duration-300"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
          }}
        />
      )}

      {/* 3. Sleek Top Horizon Accent Line */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[1px] w-3/4 max-w-5xl -translate-x-1/2 bg-brand/25 shadow-[0_0_15px_#DF0E0E]" />

      {/* 4. Connected 2D Tech Constellation Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      />
    </div>
  );
}
