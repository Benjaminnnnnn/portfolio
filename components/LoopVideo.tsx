"use client";

import { useEffect, useRef } from "react";
import { withBasePath } from "@/lib/base-path";
import { useLocale } from "./site/LocaleProvider";

// A silent loop that loads and plays only while on screen. `src` is the path without
// its extension. With a label it is content and gets controls; without, it is decoration.
export function LoopVideo({ src, label: labelEn, labelZh, className }: { src: string; label?: string; labelZh?: string; className?: string }) {
  const label = useLocale().locale === "zh-TW" && labelZh ? labelZh : labelEn;
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let paused = false; // by the reader: leave it that way when it scrolls back in
    let auto = false;
    const onPause = () => { if (!auto) paused = true; };
    const onPlay = () => { paused = false; };
    const observer = new IntersectionObserver(([entry]) => {
      auto = !entry.isIntersecting;
      if (auto) video.pause();
      else if (!paused) video.play().catch(() => {});
    }, { threshold: .2 });
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
    };
  }, []);
  return <video ref={ref} className={className} src={withBasePath(`${src}.mp4`)} poster={withBasePath(`${src}-poster.webp`)} muted loop playsInline preload="none" controls={!!label} aria-label={label} aria-hidden={label ? undefined : true} tabIndex={label ? undefined : -1} />;
}
