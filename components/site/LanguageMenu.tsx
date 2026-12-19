"use client";

import { useEffect, useRef, useState } from "react";
import { type Locale, localeNames, useLocale } from "./LocaleProvider";

const globe = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
  </svg>
);

// Globe button with a language list, styled like the THEME/SOUND hover panel.
// Renders nothing outside the home page, where there is no LocaleProvider.
export function LanguageMenu({ reveal }: { reveal: boolean }) {
  const { t, locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!setLocale) return null;

  return (
    <div className="site-language" ref={root}>
      <button
        ref={trigger}
        className="site-preference-control"
        aria-label={t.language}
        aria-expanded={open}
        aria-controls="site-language-menu"
        onClick={() => setOpen((current) => !current)}
      >
        {/* Shown with the intro, alongside the scrambling labels. */}
        {reveal ? <span className="intro-scramble">{globe}</span> : globe}
      </button>
      <ul id="site-language-menu" className={`site-language-menu${open ? " is-visible" : ""}`}>
        {(Object.keys(localeNames) as Locale[]).map((code) => (
          <li key={code}>
            <button
              lang={code}
              aria-pressed={code === locale}
              onClick={() => {
                setLocale(code);
                setOpen(false);
              }}
            >
              <span aria-hidden="true">{code === locale ? "[•] " : "[ ] "}</span>
              {localeNames[code]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
