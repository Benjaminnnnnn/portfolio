"use client";

import { withBasePath } from "@/lib/base-path";
import { useLocale } from "./site/LocaleProvider";

// Two images of the same view with a draggable divider. A native range input does the
// pointer, touch and keyboard work; its thumb is the handle.
export function Compare({ before, after, labels: labelsEn, labelsZh, alt: altEn, altZh, width, height }: { before: string; after: string; labels: [string, string]; labelsZh?: [string, string]; alt: string; altZh?: string; width: number; height: number }) {
  const zh = useLocale().locale === "zh-TW";
  const labels = zh && labelsZh ? labelsZh : labelsEn;
  const alt = zh && altZh ? altZh : altEn;
  return <div className="compare" style={{ aspectRatio: `${width} / ${height}` }}>
    <img src={withBasePath(before)} alt={`${alt}${zh ? "：" : ": "}${labels[0]}`} width={width} height={height} loading="lazy" />
    <img className="compare-after" src={withBasePath(after)} alt={`${alt}${zh ? "：" : ": "}${labels[1]}`} width={width} height={height} loading="lazy" />
    <span aria-hidden="true">{labels[0]}</span><span aria-hidden="true">{labels[1]}</span>
    <input type="range" min="0" max="100" step="any" defaultValue="50" aria-label={zh ? `${labels[0]}與${labels[1]}之間的分隔線` : `Divider between ${labels[0]} and ${labels[1]}`}
      onInput={(event) => event.currentTarget.parentElement!.style.setProperty("--at", `${event.currentTarget.value}%`)} />
  </div>;
}
