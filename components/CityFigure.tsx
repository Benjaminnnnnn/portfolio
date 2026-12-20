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
const overlap = [["10%", .9], ["20%", .63], ["30%", .42]] as const;
const zhCells: Record<string, string> = { Garden: "花園", Barn: "穀倉", "City block": "城市街區", "17 min": "17 分鐘", "1 h 48 min": "1 小時 48 分", "32 min": "32 分鐘", "2 h": "2 小時", "15,000 each": "每塊 15,000" };

export function CityFigure({ kind }: { kind: CityFigureKind }) {
  const zh = useLocale().locale === "zh-TW";
  const cell = (text: string) => zh ? zhCells[text] ?? text : text;
  switch (kind) {
    case "pipeline":
      return <ol className="city-steps">{steps.map(([image, name, note, nameZh, noteZh]) => <li key={image}><img src={withBasePath(`${media}/step-${image}.webp`)} alt="" width={640} height={480} loading="lazy" /><strong>{zh ? nameZh : name}</strong><span>{zh ? noteZh : note}</span></li>)}</ol>;
    case "unseen":
      return <Compare before={`${media}/barn-photo.webp`} after={`${media}/barn-render.webp`} labels={zh ? ["照片", "渲染"] : ["Photo", "Render"]} alt={zh ? "停著紅色腳踏車架的穀倉" : "Barn with a red bike rack"} width={1400} height={875} />;
    case "seam":
      return <Compare before={`${media}/seam-truth.webp`} after={`${media}/seam-render.webp`} labels={zh ? ["原圖", "渲染"] : ["Original", "Render"]} alt={zh ? "兩個區塊交界的城市路口" : "City junction where two blocks join"} width={800} height={500} />;
    case "failure":
      return <Compare before={`${media}/fail-truth.webp`} after={`${media}/fail-render.webp`} labels={zh ? ["原圖", "渲染"] : ["Original", "Render"]} alt={zh ? "城市街區邊緣的高塔" : "Tower at the edge of the city block"} width={1200} height={750} />;
    case "results":
      return <div className="city-table" tabIndex={0} role="region" aria-label={zh ? "結果表格" : "Results table"}><table>
        <thead><tr>{(zh ? ["場景", "分塊數", "PSNR (dB)", "記憶體峰值", "訓練時間", "步數", "SSIM", "LPIPS", "Splats"] : ["Scene", "Pieces", "PSNR (dB)", "Peak memory", "Training", "Steps", "SSIM", "LPIPS", "Splats"]).map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
        <tbody>{results.map(row => <tr key={row.join()}>{row.map((text, index) => index ? <td key={index}>{cell(text)}</td> : <th key={index} scope="row">{cell(text)}</th>)}</tr>)}</tbody>
      </table></div>;
    case "overlap":
      return <div className="project-diagram"><div className="city-bars">
        <p>{zh ? "接縫附近的畫質損失（dB）" : "Quality lost near a join, in dB"}</p>
        {overlap.map(([share, gap]) => <div key={share}><span>{zh ? `重疊 ${share}` : `${share} overlap`}</span><div><i style={{ width: `${gap * 100}%` }} /></div><strong>{gap.toFixed(2)}</strong></div>)}
        <small>{zh ? "虛線：0.5 dB 目標" : "Dashed line: the 0.5 dB target"}</small>
      </div></div>;
  }
}
