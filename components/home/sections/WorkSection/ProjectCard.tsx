import { ProjectArtwork } from "@/components/ProjectArtwork";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "./projects";
import { projectArt } from "@/data/project-art";
import { projectMeta } from "@/data/project-meta";
import type { PortfolioProjectSlug } from "@/data/portfolio-projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const slug = project.slug as PortfolioProjectSlug;
  const art = projectArt[slug];
  const meta = projectMeta[slug];
  return (
    <article className="project-card project-card-gallery" data-project-card style={{ "--card-accent": art.accent, "--card-paper": art.paper, "--card-ink": art.ink } as CSSProperties}>
      <Link className="project-media specimen-host" href={project.href} aria-label={`Read ${project.title} case study`}>
        <ProjectArtwork slug={project.slug} alt={project.alt} />
      </Link>
      <div className="project-description">
        <h3><Link href={project.href}>{project.title}</Link></h3>
        <p className="project-facts"><span>{meta.kind}</span> <span className="project-year">{meta.years}</span></p>
      </div>
    </article>
  );
}
