"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { sphereSkills } from "@/data/skills";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Point3D {
  x: number;
  y: number;
  z: number;
  label: string;
}

/**
 * Interactive 3D Fibonacci-sphere tag cloud that responds smoothly to cursor tilt.
 */
export function SkillSphere() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [angles, setAngles] = useState({ rx: 0, ry: 0 });
  const targetVelRef = useRef({ vx: 0.004, vy: 0.007 });

  const basePoints = useMemo<Point3D[]>(() => {
    const count = sphereSkills.length;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    return sphereSkills.map((label, i) => {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      return {
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
        label,
      };
    });
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const animate = () => {
      setAngles((prev) => ({
        rx: prev.rx + targetVelRef.current.vx,
        ry: prev.ry + targetVelRef.current.vy,
      }));
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetVelRef.current = {
      vx: -ny * 0.016,
      vy: nx * 0.02,
    };
  };

  const handleMouseLeave = () => {
    targetVelRef.current = { vx: 0.004, vy: 0.007 };
  };

  const radius = 128;
  const sinX = Math.sin(angles.rx);
  const cosX = Math.cos(angles.rx);
  const sinY = Math.sin(angles.ry);
  const cosY = Math.cos(angles.ry);

  const projected = basePoints.map((p) => {
    // Rotate around Y then X
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.z * cosY + p.x * sinY;
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = z1 * cosX + p.y * sinX;

    const scale = (z2 + 2.2) / 3.2;
    return {
      label: p.label,
      x: x1 * radius,
      y: y2 * radius,
      z: z2,
      scale: 0.72 + scale * 0.45,
      opacity: 0.35 + ((z2 + 1) / 2) * 0.65,
    };
  });

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="hover"
      className="relative flex h-[320px] w-full items-center justify-center overflow-hidden rounded-3xl border border-black/10 bg-white/60 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03] sm:h-[360px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.18),rgba(34,211,238,0.08)_45%,transparent_72%)]" />
      <div className="pointer-events-none absolute h-56 w-56 rounded-full border border-dashed border-violet-500/20" />
      <div className="pointer-events-none absolute h-72 w-72 rounded-full border border-cyan-400/10" />

      <div className="relative h-full w-full">
        {projected.map((item) => (
          <span
            key={item.label}
            style={{
              transform: `translate3d(calc(50% + ${item.x}px - 50%), calc(50% + ${item.y}px - 50%), 0) scale(${item.scale})`,
              opacity: item.opacity,
              zIndex: Math.round((item.z + 1) * 20),
            }}
            className="absolute left-0 top-0 select-none whitespace-nowrap rounded-full border border-violet-500/25 bg-white/80 px-3 py-1 font-mono text-xs font-medium text-zinc-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#0d0d14]/85 dark:text-cyan-200"
          >
            {item.label}
          </span>
        ))}
      </div>

      <span className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
        Interactive 3D Sphere
      </span>
    </div>
  );
}
