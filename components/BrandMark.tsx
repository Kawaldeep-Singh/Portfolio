"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-5 w-5 rounded text-[11px]",
  md: "h-9 w-9 rounded-lg text-base",
  lg: "h-20 w-20 rounded-2xl text-4xl",
};

/**
 * Solid Emerald "K" monogram brand mark.
 */
export function BrandMark({
  size = "sm",
  animated = false,
  className,
}: BrandMarkProps) {
  const baseClass = cn(
    "inline-flex shrink-0 items-center justify-center bg-brand font-display font-bold leading-none text-white shadow-brand-glow select-none",
    SIZE_CLASSES[size],
    className
  );

  if (animated) {
    return (
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
        className={baseClass}
      >
        K
      </motion.span>
    );
  }

  return (
    <span aria-hidden="true" className={baseClass}>
      K
    </span>
  );
}
