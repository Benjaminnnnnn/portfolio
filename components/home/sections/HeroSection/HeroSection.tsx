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
          <ScrambleText text={t.heroLines[0]} delay={300} letterDelay={35} />
          <br />
          <ScrambleText text={t.heroLines[1]} delay={500} letterDelay={35} />
          <br />
          <ScrambleText text={t.heroLines[2]} delay={700} letterDelay={35} />
        </h1>
      </div>
    </SectionFrame>
  );
}
