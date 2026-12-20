"use client";

import { useEffect, useState } from "react";
import { useLocale } from "./site/LocaleProvider";

type Item = { id: string; en: string; zh?: string };

// Side list of a long case study's sections. The article scrolls inside .article-scroll,
// so the current section is read from that container rather than the window.
export function StudyToc({ items }: { items: readonly Item[] }) {
  const zh = useLocale().locale === "zh-TW";
  const [active, setActive] = useState(0);

  useEffect(() => {
    const scroller = document.querySelector(".article-scroll");
    const sections = items.map(item => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const update = () => {
      const line = window.innerHeight * .35;
      setActive(Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top < line)));
    };
    update();
    scroller?.addEventListener("scroll", update, { passive: true });
    return () => scroller?.removeEventListener("scroll", update);
  }, [items]);

  return <nav className="study-toc" aria-label={zh ? "本頁章節" : "On this page"}>
    <ol>{items.map((item, index) => <li key={item.id}>
      <a href={`#${item.id}`} aria-current={index === active ? "location" : undefined}>{zh && item.zh ? item.zh : item.en}</a>
    </li>)}</ol>
  </nav>;
}
