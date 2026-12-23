"use client";

import type { CSSProperties } from "react";
import { projectArt } from "@/data/project-art";
import type { PortfolioProjectSlug } from "@/data/portfolio-projects";
import { withBasePath } from "@/lib/base-path";
import { LoopVideo } from "./LoopVideo";
import { useLocale } from "./site/LocaleProvider";

type Props = { slug: string; alt: string; altZh?: string };

// A project's own footage or screen, filling whatever frame it is given.
export function ProjectArtwork({ slug, alt, altZh }: Props) {
  const zh = useLocale().locale === "zh-TW";
  const { src, video, at = "50% 50%", zoom = 1 } = projectArt[slug as PortfolioProjectSlug].cover;
  return <div className="project-artwork" role="img" aria-label={zh && altZh ? altZh : alt} style={{ "--at": at, "--zoom": zoom } as CSSProperties}>
    {video ? <LoopVideo src={src} /> : <img src={withBasePath(src)} alt="" loading="lazy" decoding="async" />}
  </div>;
}
