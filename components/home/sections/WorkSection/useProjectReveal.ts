"use client";

import { useEffect, type RefObject } from "react";

// Lead cards are unveiled as they are reached (see [data-reveal] in work.css).
// Without JS or with reduced motion they are simply there.
export function useProjectReveal(section: RefObject<HTMLElement | null>, grid: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = section.current?.closest<HTMLElement>("#home-scroll");
    if (!grid.current || !root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...grid.current.querySelectorAll<HTMLElement>("[data-project-card]")];
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach(({ target }, i) => {
        observer.unobserve(target);
        (target as HTMLElement).style.setProperty("--wait", `${i * 90}ms`);
        (target as HTMLElement).dataset.reveal = "in";
      });
    }, { root, threshold: .15 });
    for (const card of cards) {
      card.dataset.reveal = "wait";
      observer.observe(card);
    }
    return () => {
      observer.disconnect();
      for (const card of cards) delete card.dataset.reveal;
    };
  }, [section, grid]);
}
