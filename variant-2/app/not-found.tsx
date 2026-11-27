"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Compass } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <main className="bg-dot-pattern-dark relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-dark-bg px-4 text-center text-dark-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-brand/10 blur-[140px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-lg space-y-6 rounded-3xl border border-dark-border bg-dark-surface p-10 shadow-brand-glow backdrop-blur-xl"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-brand/40 bg-brand/10 text-brand-bright">
          <Compass className="h-7 w-7" />
        </div>

        <div className="flex items-center justify-center gap-2">
          <BrandMark size="sm" />
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-bright">
            Error 404
          </p>
        </div>

        <h1 className="font-display text-4xl font-bold tracking-tight text-dark-ink sm:text-5xl">
          Route Not Found
        </h1>
        <p className="text-sm leading-relaxed text-dark-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Return to the main portfolio.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-brand-glow transition hover:bg-brand-deep"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </motion.div>
    </main>
  );
}
