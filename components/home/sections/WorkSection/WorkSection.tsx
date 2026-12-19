"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { SectionFrame } from "../../shared/SectionFrame";
import { ProjectCard } from "./ProjectCard";
import { projects } from "./projects";
import { useProjectReveal } from "./useProjectReveal";

// Tells the card under the pointer where it is being lit from (see specimens.css).
function light(event: PointerEvent) {
  const card = (event.target as Element).closest<HTMLElement>(".specimen-host");
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${((event.clientX - box.left) / box.width * 100).toFixed(1)}%`);
  card.style.setProperty("--my", `${((event.clientY - box.top) / box.height * 100).toFixed(1)}%`);
}

export function WorkSection() {
  const section = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  useProjectReveal(section, grid);

  // While cards fill the screen, the fixed header gets a backing (see work.css).
  useEffect(() => {
    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => root.toggleAttribute("data-cards", entry.isIntersecting), { rootMargin: "-8% 0px -8% 0px" });
    observer.observe(section.current!);
    return () => {
      observer.disconnect();
      root.removeAttribute("data-cards");
    };
  }, []);

  return (
    <SectionFrame ref={section} name="work" className="work-section work-gallery-section" id="work">
      <header className="work-gallery-heading"><h2>Selected work</h2><p>{projects.length} projects: AI products, web and iOS apps, systems, and coursework</p></header>
      <div ref={grid} className="projects-grid work-gallery-grid" onPointerMove={light}>
        {projects.map((project) => <ProjectCard project={project} key={project.slug} />)}
      </div>
      <div className="work-fade" aria-hidden="true" />
      <a className="all-repositories" href="https://github.com/Benjaminnnnnn?tab=repositories" target="_blank" rel="noreferrer">All repositories on GitHub <span aria-hidden="true">↗</span></a>
    </SectionFrame>
  );
}
