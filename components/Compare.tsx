"use client";

import { withBasePath } from "@/lib/base-path";

// Two images of the same view with a draggable divider. A native range input does the
// pointer, touch and keyboard work; its thumb is the handle.
export function Compare({ before, after, labels, alt, width, height }: { before: string; after: string; labels: [string, string]; alt: string; width: number; height: number }) {
  return <div className="compare" style={{ aspectRatio: `${width} / ${height}` }}>
    <img src={withBasePath(before)} alt={`${alt}: ${labels[0]}`} width={width} height={height} loading="lazy" />
    <img className="compare-after" src={withBasePath(after)} alt={`${alt}: ${labels[1]}`} width={width} height={height} loading="lazy" />
    <span aria-hidden="true">{labels[0]}</span><span aria-hidden="true">{labels[1]}</span>
    <input type="range" min="0" max="100" step="any" defaultValue="50" aria-label={`Divider between ${labels[0]} and ${labels[1]}`}
      onInput={(event) => event.currentTarget.parentElement!.style.setProperty("--at", `${event.currentTarget.value}%`)} />
  </div>;
}
