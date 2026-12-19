"use client";

import { useRef } from "react";
import { useLocale } from "../../../site/LocaleProvider";
import { SectionFrame } from "../../shared/SectionFrame";
import { CursorMorphCanvas } from "./CursorMorphCanvas";
import { HyperspaceCanvas } from "./HyperspaceCanvas";
import { SourceRings } from "./SourceRings";
import { usePurposeTimeline } from "./usePurposeTimeline";

export function PurposeSection() {
  const section = useRef<HTMLElement>(null);
  const ringProgress = usePurposeTimeline(section);
  const { t } = useLocale();

  return (
    <>
      <CursorMorphCanvas />
      <SectionFrame ref={section} name="purpose" id="hyper" className="hyper-section">
        <div className="hyper-sticky">
          <HyperspaceCanvas />
          <div className="hyper-stage stage-primary hyper-center">
            {t.purposePrimary.map((word, index) => <span key={index}>{word}</span>)}
          </div>
          <div className="hyper-stage stage-secondary hyper-center">
            {t.purposeSecondary.map((word, index) => <span key={index}>{word}</span>)}
          </div>
          <div className="hyper-stage stage-principles">
            <SourceRings progress={ringProgress} />
            {t.principles.map(([first, second], index) => (
              <p className={`principle p${index + 1}`} key={index}>
                {first}
                <br />
                {second}
              </p>
            ))}
          </div>
          <div className="hyper-stage stage-final hyper-center">
            {t.purposeFinal.map((word, index) => <span key={index}>{word}</span>)}
          </div>
        </div>
      </SectionFrame>
    </>
  );
}
