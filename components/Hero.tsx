"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Sparkles, Terminal } from "lucide-react";
import { HeroCanvas } from "@/components/canvas/HeroCanvas";
import { SplitText } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { siteConfig } from "@/data/site";

/**
 * Fullscreen 3D Hero section with interactive Three.js background, SplitText headline,
 * typewriter role rotation, magnetic CTAs, and 3D-tiltable framed profile portrait.
 */
export function Hero() {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState<string>(siteConfig.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) {
      setTypedRole(siteConfig.roles[0]);
      return;
    }

    const currentRole = siteConfig.roles[roleIndex];
    const speed = isDeleting ? 38 : 72;

    const timer = setTimeout(() => {
      if (!isDeleting && typedRole.length < currentRole.length) {
        setTypedRole(currentRole.slice(0, typedRole.length + 1));
      } else if (!isDeleting && typedRole.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1350);
      } else if (isDeleting && typedRole.length > 0) {
        setTypedRole(currentRole.slice(0, typedRole.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % siteConfig.roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [isDeleting, reducedMotion, roleIndex, typedRole]);

  const handlePhotoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 16;
    setTilt({ x: y, y: x });
  };

  const resetPhotoTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      <HeroCanvas />

      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left copy */}
        <div className="space-y-7 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-zinc-800 backdrop-blur-md dark:border-white/15 dark:bg-white/5 dark:text-zinc-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>Available for Senior Full Stack &amp; Team Lead Roles</span>
          </motion.div>

          <div className="space-y-4">
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-zinc-950 dark:text-white sm:text-6xl xl:text-7xl">
              <SplitText
                text="Hi, I'm Kawaldeep Singh"
                delay={0.25}
                highlightWords={["Kawaldeep", "Singh"]}
              />
            </h1>

            <div className="flex min-h-[2.25rem] items-center gap-2.5 font-mono text-base font-medium text-zinc-700 dark:text-cyan-300 sm:text-xl">
              <Terminal className="h-4 w-4 shrink-0 text-violet-500 dark:text-violet-400" />
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="inline-block h-5 w-[2px] animate-pulse bg-cyan-400"
              />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg"
          >
            Building high-throughput MERN &amp; Next.js platforms, React Native mobile apps,
            and resilient AWS + Docker production infrastructure from Gurgaon, India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <MagneticButton
              href="#projects"
              onClick={() => scrollTo("#projects")}
              className="gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(124,58,237,0.4)] transition hover:brightness-110"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={siteConfig.cvPath}
              download="Kawaldeep_Singh_CV.pdf"
              className="gap-2 rounded-full border border-black/15 bg-white/80 px-6 py-3.5 text-sm font-semibold text-zinc-900 backdrop-blur-md transition hover:border-cyan-400/60 dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              <span>Download CV</span>
            </MagneticButton>

            <MagneticButton
              href="#contact"
              onClick={() => scrollTo("#contact")}
              className="gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-6 py-3.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-200"
            >
              <span>Hire Me</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right framed profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div
            onMouseMove={handlePhotoMove}
            onMouseLeave={resetPhotoTilt}
            data-cursor="hover"
            className={`relative w-full max-w-[340px] sm:max-w-[380px] ${
              reducedMotion ? "" : "animate-float"
            }`}
            style={{ perspective: "1000px" }}
          >
            <div
              className="relative rounded-[2rem] bg-gradient-to-br from-violet-500 via-fuchsia-500/60 to-cyan-400 p-[2px] shadow-[0_0_70px_rgba(124,58,237,0.32)] transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-zinc-950">
                <div className="relative aspect-[4/4.6] w-full">
                  <Image
                    src={siteConfig.profileImage}
                    alt="Kawaldeep Singh — Full Stack Developer"
                    fill
                    priority
                    sizes="(max-width: 768px) 340px, 380px"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-75" />
                </div>

                {/* Floating badge inside card */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/15 bg-black/60 px-4 py-3 backdrop-blur-xl">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {siteConfig.name}
                    </p>
                    <p className="font-mono text-[11px] text-cyan-300">
                      MERN &bull; Next.js &bull; AWS
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    OPEN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo("#about")}
        aria-label="Scroll down to About section"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 transition hover:text-cyan-400 dark:text-zinc-400"
      >
        <span>Scroll</span>
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-black/20 p-1.5 dark:border-white/20">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-cyan-400" />
        </span>
      </button>
    </section>
  );
}
