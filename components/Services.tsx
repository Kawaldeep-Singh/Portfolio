"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { freelancePerks, services } from "@/data/services";
import { RiseText, Settle } from "@/components/Motion";
import { useScrollTo } from "@/components/SmoothScrollProvider";
import { SELECT_SERVICE } from "@/components/Contact";
import { cn } from "@/lib/utils";

export function Services() {
  const [open, setOpen] = useState<string | null>(services[0].id);
  const scrollTo = useScrollTo();

  const ask = (id: string) => {
    window.dispatchEvent(new CustomEvent(SELECT_SERVICE, { detail: id }));
    scrollTo("#contact-form");
  };

  return (
    <section id="services" className="bg-sheet py-section">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
          <RiseText text="Hire me for a project" className="wide text-display md:col-span-7" />
          <Settle className="md:col-span-5 lg:col-span-4 lg:col-start-9">
            <p className="text-lead text-ink-soft">
              Pick what you need built. Choosing one fills in the project type on the contact form.
            </p>
          </Settle>
        </div>

        <ul className="mt-block border-b border-line">
          {services.map((service) => {
            const isOpen = open === service.id;
            return (
              <li key={service.id} className="border-t border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : service.id)}
                    aria-expanded={isOpen}
                    aria-controls={`service-${service.id}`}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-8"
                  >
                    <span
                      className={cn(
                        "wide text-title transition-[color,transform] duration-500 ease-out group-hover:translate-x-2 group-hover:text-pine",
                        isOpen && "text-pine"
                      )}
                    >
                      {service.title}
                    </span>
                    <span
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-md transition-colors duration-300",
                        isOpen ? "bg-gold" : "bg-paper group-hover:bg-gold"
                      )}
                    >
                      <Plus
                        aria-hidden="true"
                        className={cn("h-5 w-5 transition-transform duration-500 ease-out", isOpen && "rotate-45")}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={`service-${service.id}`}
                  className={cn(
                    "grid transition-[grid-template-rows,visibility] duration-500 ease-out",
                    isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-8 pb-10 pt-1 md:grid-cols-12 md:gap-10 md:pb-14">
                      <p className="max-w-[52ch] text-lead text-ink-soft md:col-span-6">{service.description}</p>
                      <ul className="space-y-2.5 md:col-span-3">
                        {service.deliverables.map((d) => (
                          <li key={d} className="flex gap-3">
                            <span aria-hidden="true" className="mt-[0.45em] h-2.5 w-2.5 shrink-0 bg-gold" />
                            {d}
                          </li>
                        ))}
                      </ul>
                      <div className="p-1 md:col-span-3 md:justify-self-end">
                        <button type="button" onClick={() => ask(service.id)} className="btn-pine">
                          Ask about this
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-block grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {freelancePerks.map((perk, i) => (
            <Settle key={perk.title} delay={i * 0.07}>
              <h3 className="text-lg font-semibold">{perk.title}</h3>
              <p className="mt-2 text-ink-soft">{perk.desc}</p>
            </Settle>
          ))}
        </div>
      </div>
    </section>
  );
}
