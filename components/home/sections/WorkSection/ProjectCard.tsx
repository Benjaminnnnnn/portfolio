import { ProjectArtwork } from "@/components/ProjectArtwork";
import { ProjectLink } from "@/components/site/ProjectTransition";
import { L, useLocale } from "@/components/site/LocaleProvider";
import { projectMeta } from "@/data/project-meta";
import { projectsZh, projectLinesZh } from "@/data/projects-zh-TW";
import type { PortfolioProjectSlug } from "@/data/portfolio-projects";
import type { Project } from "./projects";

const line = (project: Project) => {
  const slug = project.slug as PortfolioProjectSlug;
  return <L en={project.line} zh={projectsZh[slug].study?.title ?? projectLinesZh[slug]} />;
};

// A lead project: its footage fills the frame, with one sentence underneath.
export function ProjectCard({ project }: { project: Project }) {
  const slug = project.slug as PortfolioProjectSlug;
  const { t } = useLocale();
  return (
    <article className="project-card project-card-gallery" data-project-card>
      <ProjectLink className="project-media" href={project.href} aria-label={t.readCaseStudy.replace("{title}", project.title)}>
        <ProjectArtwork slug={slug} alt={project.alt} altZh={projectsZh[slug].coverAlt} />
      </ProjectLink>
      <div className="project-description">
        <h3><ProjectLink href={project.href}>{project.title}</ProjectLink></h3>
        <p>{line(project)}</p>
        <span className="project-year">{projectMeta[slug].years}</span>
      </div>
    </article>
  );
}

// Everything else: one line each. Pointing at a row (or tabbing to it) uncovers its screen.
export function ProjectRow({ project }: { project: Project }) {
  const slug = project.slug as PortfolioProjectSlug;
  return (
    <li>
      <ProjectLink className="project-row" href={project.href}>
        <strong>{project.title}</strong>
        <span className="project-row-line">{line(project)}</span>
        <span className="project-year">{projectMeta[slug].years}</span>
        <span className="project-row-shot" aria-hidden="true"><ProjectArtwork slug={slug} alt="" /></span>
      </ProjectLink>
    </li>
  );
}
