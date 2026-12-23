"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "../../../site/LocaleProvider";
import { SectionFrame } from "../../shared/SectionFrame";
import { ProjectCard, ProjectRow } from "./ProjectCard";
import { leadProjects, moreProjects } from "./projects";
import { useProjectReveal } from "./useProjectReveal";

export function WorkSection() {
  const section = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const { t } = useLocale();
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
      <header className="work-gallery-heading"><h2>{t.workTitle}</h2></header>
      <div ref={grid} className="projects-grid work-gallery-grid">
        {leadProjects.map((project) => <ProjectCard project={project} key={project.slug} />)}
      </div>
      <h3 className="work-more">{t.moreWork}</h3>
      <ul className="project-rows">{moreProjects.map((project) => <ProjectRow project={project} key={project.slug} />)}</ul>
      <div className="work-fade" aria-hidden="true" />
      <a className="all-repositories" href="https://github.com/Benjaminnnnnn?tab=repositories" target="_blank" rel="noreferrer">{t.allRepos} <span aria-hidden="true">↗</span></a>
    </SectionFrame>
  );
}
