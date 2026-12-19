import type { CityFigureKind } from "@/data/project-visuals";
import { withBasePath } from "@/lib/base-path";
import { Compare } from "./Compare";

const media = "/project-media/city-3d";

const steps = [
  ["frames", "Frames", "Keep the sharp ones"],
  ["cameras", "Cameras", "COLMAP places each photo"],
  ["blocks", "Blocks", "Cut into an overlapping grid"],
  ["splats", "Splats", "Train each block, then merge"],
  ["stream", "Stream", "Send nearby detail first"],
];

// Every number is from docs/RESULTS.md in the city-3d repository.
const results = [
  ["Garden", "1", "26.94", "8.6 GB", "17 min", "7,000", "0.847", "0.170", "1.88M"],
  ["Barn", "1", "29.26", "10.4 GB", "1 h 48 min", "30,000", "0.892", "0.177", "2.50M"],
  ["City block", "1", "25.14", "7.7 GB", "32 min", "15,000", "0.849", "0.230", "1.58M"],
  ["City block", "4", "25.24", "6.4 GB", "2 h", "15,000 each", "0.850", "0.236", "1.61M"],
];
const overlap = [["10%", .9], ["20%", .63], ["30%", .42]] as const;

export function CityFigure({ kind }: { kind: CityFigureKind }) {
  switch (kind) {
    case "pipeline":
      return <ol className="city-steps">{steps.map(([image, name, note]) => <li key={image}><img src={withBasePath(`${media}/step-${image}.webp`)} alt="" width={640} height={480} loading="lazy" /><strong>{name}</strong><span>{note}</span></li>)}</ol>;
    case "unseen":
      return <Compare before={`${media}/barn-photo.webp`} after={`${media}/barn-render.webp`} labels={["Photo", "Render"]} alt="Barn with a red bike rack" width={1400} height={875} />;
    case "seam":
      return <Compare before={`${media}/seam-truth.webp`} after={`${media}/seam-render.webp`} labels={["Original", "Render"]} alt="City junction where two blocks join" width={800} height={500} />;
    case "failure":
      return <Compare before={`${media}/fail-truth.webp`} after={`${media}/fail-render.webp`} labels={["Original", "Render"]} alt="Tower at the edge of the city block" width={1200} height={750} />;
    case "results":
      return <div className="city-table" tabIndex={0} role="region" aria-label="Results table"><table>
        <thead><tr>{["Scene", "Pieces", "PSNR (dB)", "Peak memory", "Training", "Steps", "SSIM", "LPIPS", "Splats"].map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
        <tbody>{results.map(row => <tr key={row.join()}>{row.map((cell, index) => index ? <td key={index}>{cell}</td> : <th key={index} scope="row">{cell}</th>)}</tr>)}</tbody>
      </table></div>;
    case "overlap":
      return <div className="project-diagram"><div className="city-bars">
        <p>Quality lost near a join, in dB</p>
        {overlap.map(([share, gap]) => <div key={share}><span>{share} overlap</span><div><i style={{ width: `${gap * 100}%` }} /></div><strong>{gap.toFixed(2)}</strong></div>)}
        <small>Dashed line: the 0.5 dB target</small>
      </div></div>;
  }
}
