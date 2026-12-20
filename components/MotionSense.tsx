"use client";

import { useEffect, useState } from "react";
import { projectMeta } from "@/data/project-meta";
import { withBasePath } from "@/lib/base-path";
import styles from "./MotionSense.module.css";
import { projectsZh } from "@/data/projects-zh-TW";
import { useLocale } from "./site/LocaleProvider";

// Illustrative trials only. The 7 × 7 sheet samples flexion from 0° to 120° in 2.5° steps.
const trials = [
  { name: "PPE A", peak: 120, seconds: 3, color: "#007456" },
  { name: "PPE B", peak: 100, seconds: 3.8, color: "#4057bf" },
  { name: "PPE C", peak: 80, seconds: 4.6, color: "#b54716" },
];
const duration = Math.max(...trials.map(t => t.seconds));

function angle(peak: number, progress: number, seconds: number, normalized: boolean) {
  const phase = progress / 100 * (normalized ? 1 : duration / seconds);
  return peak * Math.sin(Math.PI * Math.min(phase, 1)) ** 2;
}

const curves = trials.map(({ peak, seconds }) =>
  [false, true].map(normalized => Array.from({ length: 101 }, (_, i) =>
    `${i},${125 - angle(peak, i, seconds, normalized)}`).join(" ")),
);

export function MotionSense() {
  const [normalized, setNormalized] = useState(true);
  const [progress, setProgress] = useState(50);
  const [playing, setPlaying] = useState(false);
  const zh = useLocale().locale === "zh-TW";
  const seconds = normalized ? trials.reduce((sum, t) => sum + t.seconds, 0) / trials.length : duration;
  const position = normalized ? Math.round(progress) + "%" : (progress * seconds / 100).toFixed(2) + " s";

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let frame: number;
    function tick(now: number) {
      const step = Math.max(0, now - last) / (seconds * 10);
      setProgress(p => (p + step) % 100);
      last = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, seconds]);

  return (
    <figure className="study-hero">
      <div className={styles.player}>
        <div className={styles.title}>
          <h2>{zh ? "深蹲" : "Deep squat"}</h2>
          <span>{zh ? "模擬試驗" : "Simulated trials"}</span>
        </div>
        <div className={styles.models}>
          {trials.map(({ name, peak, color, seconds }) => {
            const degrees = angle(peak, progress, seconds, normalized);
            const frame = Math.round(degrees / 2.5);
            return <div key={name}>
              <div className={styles.reading}><b style={{ color }}>{name}</b> <span>{Math.round(degrees)}°</span></div>
              <div className={styles.pose} aria-hidden="true" style={{
                backgroundImage: `url(${withBasePath("/project-media/motion-sense.webp")})`,
                backgroundPosition: `${frame % 7 / 6 * 100}% ${Math.floor(frame / 7) / 6 * 100}%`,
              }} />
            </div>;
          })}
        </div>
        <div className={styles.metric}>{zh ? "膝關節彎曲角度" : "Knee flexion"}</div>
        <div className={styles.plot}>
          <svg viewBox="0 0 100 130" preserveAspectRatio="none" aria-hidden="true">
            {trials.map(({ name, color }, index) =>
              <polyline key={name} stroke={color} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke"
                points={curves[index][Number(normalized)]} />
            )}
          </svg>
          <span style={{ left: progress + "%" }} />
          <input type="range" aria-label={zh ? "深蹲播放進度" : "Squat playback"} aria-valuetext={position} value={progress} step="0.5"
            onPointerDown={() => setPlaying(false)} onChange={e => { setPlaying(false); setProgress(e.target.valueAsNumber); }} />
        </div>
        <div className={styles.controls}>
          <button type="button" aria-label={zh ? (playing ? "暫停比較" : "播放比較") : playing ? "Pause comparison" : "Play comparison"} onClick={() => setPlaying(!playing)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d={playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M3 1l12 7-12 7z"} />
            </svg>
          </button>
          <span>{position}</span>
          <div role="group" aria-label={zh ? "播放時間" : "Playback timing"}>
            <button type="button" aria-pressed={!normalized} onClick={() => setNormalized(false)}>{zh ? "實際時間" : "Actual time"}</button>
            <button type="button" aria-pressed={normalized} onClick={() => setNormalized(true)}>{zh ? "正規化" : "Normalized"}</button>
          </div>
        </div>
      </div>
      <figcaption>
        <span>{zh ? projectsZh["ppe-motion"].specimen : projectMeta["ppe-motion"].specimen}</span>
        <a href={withBasePath("/project-media/motion-sense-credits.txt")} target="_blank" rel="noreferrer">Photo credits · Écorché CC BY-SA 4.0 ↗</a>
      </figcaption>
    </figure>
  );
}
