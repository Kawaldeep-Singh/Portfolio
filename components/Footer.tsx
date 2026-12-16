import React from "react";
import { siteConfig } from "@/data/site";
import { Mark } from "@/components/Mark";

const LINKS = [
  { label: "LinkedIn", href: siteConfig.socials.linkedin },
  { label: "GitHub", href: siteConfig.socials.github },
  { label: "Email", href: `mailto:${siteConfig.email}` },
];

export function Footer() {
  return (
    <footer className="relative z-10 bg-pine-deep py-12 text-white">
      <div className="wrap flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-4">
          <Mark className="h-8 w-auto text-gold" />
          <span>
            {siteConfig.name}, {new Date().getFullYear()}
          </span>
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex min-h-11 items-center"
              >
                <span className="link">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
