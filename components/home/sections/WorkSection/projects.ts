import { leadCount, projects as portfolioProjects } from "@/data/portfolio-projects";

const projects = portfolioProjects.map((project) => ({
  title: project.title,
  alt: project.coverAlt,
  href: `/${project.slug}`,
  slug: project.slug,
  line: project.study?.title ?? project.headline,
}));

export type Project = (typeof projects)[number];
export const leadProjects = projects.slice(0, leadCount);
export const moreProjects = projects.slice(leadCount);
