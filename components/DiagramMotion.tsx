"use client";

import { useEffect } from "react";

// Diagrams draw themselves when reached: parts settle in the order they were authored,
// connectors draw from their start, bars grow to their value. Without JS or with
// reduced motion they are simply there.
export function DiagramMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const drawings = [...document.querySelectorAll<SVGSVGElement>(".tech-diagram svg, .cloud-arch svg")]
      .filter((svg) => svg.getBoundingClientRect().top > window.innerHeight * .8);
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const svg = target as SVGSVGElement;
        svg.style.opacity = "";
        const parts = [...svg.children] as SVGElement[];
        const gap = Math.min(70, 1400 / parts.length);
        parts.forEach((part, i) => {
          const timing = { duration: 500, delay: i * gap, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" } as const;
          const line = part.matches(".td-flow:not(.td-flow-dashed)") ? part.querySelector("polyline") : null;
          if (line) {
            const length = line.getTotalLength();
            line.animate([{ strokeDasharray: length, strokeDashoffset: length }, { strokeDasharray: length, strokeDashoffset: 0 }], { ...timing, duration: 450 });
            part.querySelectorAll("path, text").forEach((tip) => tip.animate([{ opacity: 0 }, { opacity: 1 }], { ...timing, delay: i * gap + 300, duration: 200 }));
          } else part.animate([{ opacity: 0, translate: "0 6px" }, { opacity: 1, translate: "0 0" }], timing);
          const bars = part.matches("[class^=td-bar-pass], [class^=td-bar-muted]") ? [part] : [...part.querySelectorAll<SVGElement>("rect[class*=td-bar-]")];
          bars.forEach((bar) => { bar.style.transformBox = "fill-box"; bar.style.transformOrigin = "0 50%"; bar.animate([{ scale: "0 1" }, { scale: "1 1" }], { ...timing, delay: i * gap + 150, duration: 900 }); });
        });
      }
    }, { root: document.querySelector(".article-scroll"), threshold: .35 });
    for (const svg of drawings) {
      svg.style.opacity = "0";
      observer.observe(svg);
    }
    return () => {
      observer.disconnect();
      for (const svg of drawings) svg.style.opacity = "";
    };
  }, []);
  return null;
}
