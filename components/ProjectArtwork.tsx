"use client";

import { Specimen } from "./specimens/Specimen";
import { useLocale } from "./site/LocaleProvider";

type Props = { slug: string; alt: string; altZh?: string };

// Covers are specimens: one crafted object per project (components/specimens).
export function ProjectArtwork({ slug, alt, altZh }: Props) {
  const zh = useLocale().locale === "zh-TW";
  return <div className={`project-artwork product-cover product-cover-${slug}`} data-cover-kind="specimen" role="img" aria-label={zh && altZh ? altZh : alt}>
    <Specimen slug={slug} />
  </div>;
}
