"use client";

import React from "react";
import { siteConfig } from "@/data/site";
import { RevealImage, ScrubText, Settle } from "@/components/Motion";

const FACTS = [
  {
    term: "Education",
    detail: `${siteConfig.education.degree}, ${siteConfig.education.period}. ${siteConfig.education.institution}`,
  },
  { term: "Coursework", detail: siteConfig.education.coursework },
  { term: "Leadership", detail: "Code reviews, release workflow, and mentoring junior developers and interns" },
  { term: "Open to", detail: "Full-time roles and selected freelance projects" },
];

export function About() {
  return (
    <section id="about" className="bg-sheet py-section">
      <div className="wrap">
        <h2 className="sr-only">About</h2>
        <ScrubText
          className="wide max-w-[26ch] text-display !leading-[1.08]"
          text="I take products from an empty repository to production: the interface, the APIs behind it, the app in the store, and the servers it all runs on."
        />

        <div className="mt-block grid gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
          <RevealImage
            src={siteConfig.profileImage}
            alt="Kawaldeep Singh in a black shirt, standing in an office"
            sizes="(max-width: 768px) 220px, 300px"
            className="aspect-[4/5] w-full max-w-[220px] self-end md:col-span-4 md:max-w-[300px]"
            imageClassName="object-top"
          />

          <div className="flex flex-col justify-end md:col-span-8 lg:col-span-7 lg:col-start-6">
            <Settle>
              <p className="text-lead text-ink-soft">
                In {siteConfig.yearsOfExperience}+ years I have shipped more than ten platforms across three
                companies, mostly with the MERN stack, Next.js and Laravel. The largest is
                PropertyDekho247, a real estate marketplace whose web platform, Android and iOS
                apps and AWS infrastructure I led end to end.
              </p>
            </Settle>
            <dl className="mt-10 md:mt-14">
              {FACTS.map((fact) => (
                <div key={fact.term} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-semibold">{fact.term}</dt>
                  <dd className="text-ink-soft">{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
