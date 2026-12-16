"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { RevealImage, RiseText, Settle } from "@/components/Motion";
import { cn } from "@/lib/utils";

/** Projects with a real screenshot get the large treatment, the rest are listed below. */
const hasShot = (p: ProjectItem) => p.image.includes("/shots/");
const [lead, ...featured] = projects.filter(hasShot);
const others = projects.filter((p) => !hasShot(p));

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function VisitLine({ project }: { project: ProjectItem }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
      {host(project.liveUrl)}
      <ArrowUpRight
        aria-hidden="true"
        className="h-5 w-5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </span>
  );
}

function Shot({ project, sizes }: { project: ProjectItem; sizes: string }) {
  return (
    <RevealImage
      src={project.image}
      alt={`Home page of ${project.title}`}
      sizes={sizes}
      className="aspect-[16/10]"
      imageClassName="object-top"
    />
  );
}

export function Projects() {
  return (
    <section id="projects" className="bg-pine-deep py-section text-white">
      <div className="wrap">
        <RiseText text="Selected work, live on the web" className="wide max-w-[14ch] text-display" />

        <a
          href={lead.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-block grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-14"
        >
          <div className="lg:col-span-8">
            <Shot project={lead} sizes="(max-width: 1024px) 100vw, 66vw" />
          </div>
          <Settle className="lg:col-span-4">
            <h3 className="wide text-title">{lead.title}</h3>
            <p className="mt-4 text-pine-soft">{lead.description}</p>
            <p className="mt-4 text-pine-soft">{lead.techStack.join(", ")}</p>
            <p className="mt-6">
              <VisitLine project={lead} />
            </p>
          </Settle>
        </a>

        {/* Two independent columns, the second one starting lower. */}
        <div className="mt-block grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-16">
          {[0, 1].map((column) => (
            <div key={column} className={cn("flex flex-col gap-16 md:gap-24", column === 1 && "md:pt-40")}>
              {featured
                .filter((_, i) => i % 2 === column)
                .map((project) => (
                  <a
                    key={project.id}
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <Shot project={project} sizes="(max-width: 768px) 100vw, 50vw" />
                    <Settle className="mt-7">
                      <h3 className="wide text-title">{project.title}</h3>
                      <p className="mt-3 max-w-[52ch] text-pine-soft">{project.description}</p>
                      <p className="mt-5">
                        <VisitLine project={project} />
                      </p>
                    </Settle>
                  </a>
                ))}
            </div>
          ))}
        </div>

        <h3 className="wide mt-section text-title">More projects</h3>
        <ul className="mt-8 border-b border-pine-line">
          {others.map((project) => (
            <li key={project.id} className="border-t border-pine-line">
              <Settle className="grid gap-x-10 gap-y-1.5 py-6 md:grid-cols-12">
                <h4 className="text-xl font-semibold md:col-span-5">{project.title}</h4>
                <p className="text-pine-soft md:col-span-4">{project.tagline}</p>
                <p className="text-pine-soft md:col-span-3">
                  {project.isLive ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex">
                      <VisitLine project={project} />
                    </a>
                  ) : (
                    project.techStack.join(", ")
                  )}
                </p>
              </Settle>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
