"use client";

import { useEffect, type RefObject } from "react";

// Each card is made as you reach it: an empty frame, a light around its edge, then the
// artwork, then its hover gesture once (touch screens have no other way to see it).
// The steps are timed in work.css under [data-reveal].
export function useProjectReveal(section: RefObject<HTMLElement | null>, grid: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = section.current?.closest<HTMLElement>("#home-scroll");
    if (!grid.current || !root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...grid.current.querySelectorAll<HTMLElement>("[data-project-card]")];
    const timers: number[] = [];
    const later = (run: () => void, ms: number) => timers.push(window.setTimeout(run, ms));
    for (const card of cards) {
      const media = card.querySelector<HTMLElement>(".project-media")!;
      media.dataset.size = `${media.offsetWidth} × ${media.offsetHeight}`;
      card.dataset.reveal = "wait";
    }
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach(({ target }, i) => {
        const card = target as HTMLElement;
        const media = card.querySelector(".project-media")!;
        observer.unobserve(card);
        later(() => { card.dataset.reveal = "draw"; }, i * 140);
        later(() => media.classList.add("is-playing"), i * 140 + 1500);
        later(() => { delete card.dataset.reveal; media.classList.remove("is-playing"); }, i * 140 + 3400);
      });
    }, { root, threshold: .3 });
    cards.forEach((card) => observer.observe(card));
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      for (const card of cards) delete card.dataset.reveal;
    };
  }, [section, grid]);
}
