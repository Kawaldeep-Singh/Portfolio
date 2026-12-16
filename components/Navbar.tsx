"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useScrollTo } from "@/components/SmoothScrollProvider";
import { Mark } from "@/components/Mark";
import { cn } from "@/lib/utils";

/** Header that steps aside while reading down and returns on the first scroll up. */
export function Navbar() {
  const scrollTo = useScrollTo();
  const onHome = usePathname() === "/";
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setAtTop(y < 24);
    if (Math.abs(y - previous) > 2) setHidden(y > previous && y > 200);
  });

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => {
    setOpen(false);
    if (!onHome) return;
    e.preventDefault();
    document.documentElement.style.overflow = "";
    scrollTo(href);
  };

  const url = (hash: string) => (onHome ? hash : `/${hash}`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-out focus-within:translate-y-0",
        hidden && !open && "-translate-y-full",
        atTop && !open ? "bg-transparent" : "bg-paper shadow-[0_1px_0_#C9D3CF]"
      )}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <a
          href={url("#hero")}
          onClick={(e) => go(e, "#hero")}
          className="flex min-h-11 items-center gap-3 font-semibold"
        >
          <Mark className="h-6 w-auto text-pine" />
          {siteConfig.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {siteConfig.navLinks.map((item) => (
            <a
              key={item.href}
              href={url(item.href)}
              onClick={(e) => go(e, item.href)}
              className="py-2 font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={url("#contact")}
            onClick={(e) => go(e, "#contact")}
            className="btn-pine hidden min-h-11 px-5 sm:inline-flex"
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2.5 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="wrap absolute inset-x-0 top-[72px] flex h-[calc(100dvh-72px)] flex-col justify-between overflow-y-auto bg-paper pb-10 pt-6 lg:hidden"
          >
            <div className="flex flex-col">
              {[...siteConfig.navLinks, { label: "Contact", href: "#contact" }].map((item) => (
                <a
                  key={item.href}
                  href={url(item.href)}
                  onClick={(e) => go(e, item.href)}
                  className="wide border-b border-line py-4 text-[1.75rem] leading-tight"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <a href={siteConfig.cvPath} download className="btn-line mt-8">
              Download CV
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
