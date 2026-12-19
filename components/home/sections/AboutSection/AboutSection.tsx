"use client";

import { withBasePath } from "@/lib/base-path";
import { useLocale } from "@/components/site/LocaleProvider";
import { SectionFrame } from "../../shared/SectionFrame";

export function AboutSection() {
  const { t } = useLocale();
  return (
    <SectionFrame name="about" className="about-section">
      <div className="about-aside">
        <p className="eyebrow">{t.aboutEyebrow}</p>
        <img
          className="about-photo"
          src={withBasePath("/img/about.jpg")}
          alt={t.photoAlt}
          width={896}
          height={900}
          loading="lazy"
        />
      </div>
      <div className="about-copy">
        {t.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
    </SectionFrame>
  );
}
