import { ProjectArtwork } from "@/components/ProjectArtwork";
import { ProjectLink } from "@/components/site/ProjectTransition";
import { useLocale } from "@/components/site/LocaleProvider";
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
  const { t } = useLocale();
  return (
    <article className="project-card project-card-gallery" data-project-card style={{ "--card-accent": art.accent, "--card-paper": art.paper, "--card-ink": art.ink } as CSSProperties}>
      <ProjectLink className="project-media specimen-host" href={project.href} aria-label={t.readCaseStudy.replace("{title}", project.title)}>
        <ProjectArtwork slug={project.slug} alt={project.alt} />
      </ProjectLink>
      <div className="project-description">
        <h3><ProjectLink href={project.href}>{project.title}</ProjectLink></h3>
        <p className="project-facts"><span>{t.kinds[meta.kind] ?? meta.kind}</span> <span className="project-year">{meta.years}</span></p>
      </div>
    </article>
  );
}
