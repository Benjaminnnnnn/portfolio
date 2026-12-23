import type { PortfolioProjectSlug } from "./portfolio-projects";

export type ProjectMeta = {
  // Years from the repository (created → last push), or the project's term.
  years: string;
  // Small lime tag on the card.
  kind: string;
  // Where the specimen's material comes from.
  specimen: string;
};

export const projectMeta: Record<PortfolioProjectSlug, ProjectMeta> = {
  "city-3d": { years: "2026", kind: "Computer vision", specimen: "One flight over the trained city block, as points and as splats. Scene: MatrixCity, CC BY-NC 4.0" },
  poreia: { years: "2026", kind: "AI product", specimen: "Kyoto, stop by stop. A tour of the editable sample itinerary." },
  "physics-anything": { years: "2026", kind: "Developer tool", specimen: "A Blender render that follows the measured bounce, tracked by the tool" },
  "tartan-tickets": { years: "2026", kind: "Team project", specimen: "Refund confirmation wording from Scotty's system prompt, over the events page capture" },
  companion: { years: "2026", kind: "iOS app", specimen: "A walk through the web demo’s 3D home" },
  "ppe-motion": { years: "2026", kind: "Systems", specimen: "Measured on a real trial · subject S4" },
  cloud: { years: "2026", kind: "Systems", specimen: "Services used across the seven projects" },
  handpick: { years: "2026", kind: "iOS app", specimen: "Photos from Handpick's CC0 demo library" },
  splendor: { years: "2025–2026", kind: "Team project", specimen: "Card and noble art from the game's repository" },
  "algo-explorer": { years: "2025–2026", kind: "Web app", specimen: "Four lessons recorded from the live site at double speed" },
  "simple-db": { years: "2023", kind: "Systems", specimen: "BufferPool.getPage, from the repository" },
  "petclinic-devops": { years: "2026", kind: "DevOps", specimen: "Jenkins health in Grafana, captured from the running pipeline" },
  "333gle": { years: "2023", kind: "Systems", specimen: "Wordmark cropped from the search page capture" },
  xv6: { years: "2023", kind: "Systems", specimen: "Archived terminal capture" },
  "leetcode-clone": { years: "2023–2025", kind: "Web app", specimen: "Two Sum and its three bundled test cases" },
};
