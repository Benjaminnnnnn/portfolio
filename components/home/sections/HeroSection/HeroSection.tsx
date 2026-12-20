"use client";

import { ScrambleText } from "../../../animation/ScrambleText";
import { useLocale } from "../../../site/LocaleProvider";
import { SectionFrame } from "../../shared/SectionFrame";

export function HeroSection() {
  const { t } = useLocale();
  return (
    <SectionFrame name="hero" className="hero-section" id="top">
      <div className="hero-meta">
        <p className="hero-discipline">
          <ScrambleText text={t.discipline} letterDelay={10} />
        </p>
        <p className="hero-description">
          <ScrambleText text={t.heroDescription} letterDelay={10} />
        </p>
      </div>
      <div className="hero-copy">
        <h1>
          {t.heroLines.map((line, i) => <span key={line}>{i > 0 && <br />}<ScrambleText text={line} delay={300 + i * 200} letterDelay={35} /></span>)}
        </h1>
      </div>
    </SectionFrame>
  );
}
