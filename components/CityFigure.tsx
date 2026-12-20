"use client";

import type { CityFigureKind } from "@/data/project-visuals";
import { withBasePath } from "@/lib/base-path";
import { Compare } from "./Compare";
import { useLocale } from "./site/LocaleProvider";

const media = "/project-media/city-3d";

const steps = [
  ["frames", "Frames", "Keep the sharp ones", "影格", "只留清晰的"],
  ["cameras", "Cameras", "COLMAP places each photo", "相機", "COLMAP 算出每張照片的位置"],
  ["blocks", "Blocks", "Cut into an overlapping grid", "分塊", "切成彼此重疊的網格"],
  ["splats", "Splats", "Train each block, then merge", "Splats", "逐塊訓練，再合併"],
  ["stream", "Stream", "Send nearby detail first", "串流", "先送近處的細節"],
];

// Every number is from docs/RESULTS.md in the city-3d repository.
const results = [
  ["Garden", "1", "26.94", "8.6 GB", "17 min", "7,000", "0.847", "0.170", "1.88M"],
  ["Barn", "1", "29.26", "10.4 GB", "1 h 48 min", "30,000", "0.892", "0.177", "2.50M"],
  ["City block", "1", "25.14", "7.7 GB", "32 min", "15,000", "0.849", "0.230", "1.58M"],
  ["City block", "4", "25.24", "6.4 GB", "2 h", "15,000 each", "0.850", "0.236", "1.61M"],
];

const overlapRuns = [
  { pct: "10%", loss: 0.9, pass: false },
  { pct: "20%", loss: 0.63, pass: false },
  { pct: "30%", loss: 0.42, pass: true },
] as const;

const zhCells: Record<string, string> = {
  Garden: "花園",
  Barn: "穀倉",
  "City block": "城市街區",
  "17 min": "17 分鐘",
  "1 h 48 min": "1 小時 48 分",
  "32 min": "32 分鐘",
  "2 h": "2 小時",
  "15,000 each": "每塊 15,000",
};

function OverlapChart({ zh }: { zh: boolean }) {
  // Coordinate system: x maps [0.00, 1.00] dB into [112, 384] (width = 272).
  const plotLeft = 112;
  const plotRight = 384;
  const plotW = plotRight - plotLeft;
  const plotTop = 82;
  const plotBottom = 218;
  const xOf = (db: number) => plotLeft + db * plotW;
  const ticks = [0, 0.25, 0.5, 0.75, 1.0];
  const rowYs = [104, 146, 188];
  const barH = 22;
  const targetX = xOf(0.5);

  const label = zh
    ? "重疊比例與接縫畫質損失（dB）：10% 重疊 0.90 dB，20% 重疊 0.63 dB，30% 重疊 0.42 dB（低於 0.50 dB 目標）"
    : "Seam PSNR penalty by block overlap: 10% overlap loses 0.90 dB, 20% loses 0.63 dB, and 30% loses 0.42 dB, passing the 0.50 dB target.";

  return (
    <div className="tech-diagram tech-chart">
      <svg viewBox="0 0 460 278" role="img" aria-label={label}>
        <text className="td-chart-title" x={20} y={32}>
          {zh ? "重疊比例與接縫畫質損失" : "Seam PSNR penalty vs. block overlap"}
        </text>
        <text className="td-chart-sub" x={20} y={50}>
          {zh
            ? "MatrixCity 2×2 · 7,500 步 · 接縫 20 公尺內像素（越低越好）"
            : "MatrixCity 2×2 · 7,500 steps · pixels ≤ 20 m from join (lower is better)"}
        </text>

        {/* Vertical gridlines and x-axis ticks */}
        {ticks.map((tick) => {
          const x = xOf(tick);
          return (
            <g key={tick}>
              <line
                className={tick === 0 ? "td-axis" : "td-grid"}
                x1={x}
                y1={plotTop}
                x2={x}
                y2={plotBottom}
              />
              <text className="td-tick" x={x} y={plotBottom + 18} textAnchor="middle">
                {tick === 0 ? "0" : tick.toFixed(2)}
              </text>
            </g>
          );
        })}
        <line className="td-axis" x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} />
        <text className="td-axis-unit" x={plotRight} y={plotBottom + 36} textAnchor="end">
          {zh ? "接縫額外 PSNR 損失（dB）" : "Extra PSNR loss near seam (dB)"}
        </text>

        {/* Target reference line drawn behind the inline PASS label */}
        <line
          className="td-target-line"
          x1={targetX}
          y1={plotTop - 6}
          x2={targetX}
          y2={plotBottom}
        />
        <g transform={`translate(${targetX - 54} ${plotTop - 24})`}>
          <rect className="td-target-pill" width={108} height={18} rx={4} />
          <text className="td-target-text" x={54} y={12.5} textAnchor="middle">
            {zh ? "目標 ≤ 0.50 dB" : "Target ≤ 0.50 dB"}
          </text>
        </g>

        {/* Bars */}
        {overlapRuns.map((run, i) => {
          const y = rowYs[i];
          const w = run.loss * plotW;
          return (
            <g key={run.pct}>
              <text className="td-bar-label" x={plotLeft - 12} y={y + 15} textAnchor="end">
                {zh ? `重疊 ${run.pct}` : `${run.pct} overlap`}
              </text>
              <rect
                className={run.pass ? "td-bar-pass" : "td-bar-muted"}
                x={plotLeft}
                y={y}
                width={w}
                height={barH}
                rx={3}
              />
              {run.pass && (
                <text className="td-bar-inside" x={plotLeft + w / 2} y={y + 14.5} textAnchor="middle">
                  {zh ? "達標 · −53%" : "PASS · −53%"}
                </text>
              )}
              <text
                className={run.pass ? "td-bar-val td-val-pass" : "td-bar-val"}
                x={plotRight + 12}
                y={y + 15}
              >
                {run.loss.toFixed(2)} dB
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function CityFigure({ kind }: { kind: CityFigureKind }) {
  const zh = useLocale().locale === "zh-TW";
  const cell = (text: string) => (zh ? zhCells[text] ?? text : text);
  switch (kind) {
    case "pipeline":
      return (
        <ol className="city-steps">
          {steps.map(([image, name, note, nameZh, noteZh]) => (
            <li key={image}>
              <img src={withBasePath(`${media}/step-${image}.webp`)} alt="" width={640} height={480} loading="lazy" />
              <strong>{zh ? nameZh : name}</strong>
              <span>{zh ? noteZh : note}</span>
            </li>
          ))}
        </ol>
      );
    case "unseen":
      return (
        <Compare
          before={`${media}/barn-photo.webp`}
          after={`${media}/barn-render.webp`}
          labels={zh ? ["照片", "渲染"] : ["Photo", "Render"]}
          alt={zh ? "停著紅色腳踏車架的穀倉" : "Barn with a red bike rack"}
          width={1400}
          height={875}
        />
      );
    case "seam":
      return (
        <Compare
          before={`${media}/seam-truth.webp`}
          after={`${media}/seam-render.webp`}
          labels={zh ? ["原圖", "渲染"] : ["Original", "Render"]}
          alt={zh ? "兩個區塊交界的城市路口" : "City junction where two blocks join"}
          width={800}
          height={500}
        />
      );
    case "failure":
      return (
        <Compare
          before={`${media}/fail-truth.webp`}
          after={`${media}/fail-render.webp`}
          labels={zh ? ["原圖", "渲染"] : ["Original", "Render"]}
          alt={zh ? "城市街區邊緣的高塔" : "Tower at the edge of the city block"}
          width={1200}
          height={750}
        />
      );
    case "results":
      return (
        <div className="city-table" tabIndex={0} role="region" aria-label={zh ? "結果表格" : "Results table"}>
          <table>
            <thead>
              <tr>
                {(zh
                  ? ["場景", "分塊數", "PSNR (dB)", "記憶體峰值", "訓練時間", "步數", "SSIM", "LPIPS", "Splats"]
                  : ["Scene", "Pieces", "PSNR (dB)", "Peak memory", "Training", "Steps", "SSIM", "LPIPS", "Splats"]
                ).map((name) => (
                  <th key={name} scope="col">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((row) => (
                <tr key={row.join()}>
                  {row.map((text, index) => (index ? <td key={index}>{cell(text)}</td> : <th key={index} scope="row">{cell(text)}</th>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "overlap":
      return <OverlapChart zh={zh} />;
  }
}
