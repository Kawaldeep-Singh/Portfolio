"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  highlightWords?: string[];
  highlightClassName?: string;
}

/**
 * Splits text into word & character spans and runs a GSAP SplitText-style staggered reveal.
 */
export function SplitText({
  text,
  className,
  delay = 0.2,
  highlightWords = [],
  highlightClassName = "bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent",
}: SplitTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const chars = containerRef.current?.querySelectorAll(".split-char");
      if (!chars || chars.length === 0) return;

      gsap.fromTo(
        chars,
        {
          yPercent: 115,
          opacity: 0,
          rotateX: -35,
        },
        {
          yPercent: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.75,
          stagger: 0.025,
          delay,
          ease: "power4.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [delay, reducedMotion, text]);

  const words = text.split(" ");

  return (
    <span ref={containerRef} className={cn("inline-block", className)} aria-label={text}>
      {words.map((word, wordIdx) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9]/g, "");
        const isHighlighted = highlightWords.includes(cleanWord) || highlightWords.includes(word);

        return (
          <span
            key={`${word}-${wordIdx}`}
            aria-hidden="true"
            className="mr-[0.28em] inline-block overflow-hidden align-bottom"
          >
            {word.split("").map((char, charIdx) => (
              <span
                key={`${char}-${charIdx}`}
                className={cn(
                  "split-char inline-block will-change-transform",
                  isHighlighted && highlightClassName
                )}
              >
                {char}
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}
