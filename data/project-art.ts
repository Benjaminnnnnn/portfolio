import type { PortfolioProjectSlug } from "./portfolio-projects";

type ProjectArt = {
  alt: string;
  medium: string;
  paper: string;
  ink: string;
  accent: string;
  contrast: string;
  layout: "spread" | "diptych" | "sequence";
  // What fills the card: real footage or a real screen, cropped by focal point and zoom.
  cover: { src: string; video?: true; at?: string; zoom?: number };
  screen?: string;
  // A recording of the interface, shown in place of the still capture.
  screenVideo?: string;
};

// Editorial concepts are separate from project.cover, the real interface capture.
// Prompts and provenance: docs/project-art-prompts.json.
export const projectArt: Record<PortfolioProjectSlug, ProjectArt> = {
  "city-3d": { cover: { src: "/project-media/city-3d/city", video: true }, alt: "Aerial view of a reconstructed city block", medium: "Gaussian splats / aerial survey", paper: "#e3e7ee", ink: "#1f2836", accent: "#4c6fae", contrast: "#d9e3b4", layout: "spread", screen: "One full local upload on my M1 Pro: 410 Barn photos replayed as a 41-second video, finishing in 10 min 41 s (sped up ~60x here) before switching into the live streamed flight. Watch the live training snapshots resolve before the final LOD tiles load.", screenVideo: "/project-media/city-3d/demo" },
  poreia: { cover: { src: "/project-media/poreia/tour", video: true }, alt: "A three-day Kyoto itinerary beside a photograph of Fushimi Inari", medium: "Interactive trip planner", paper: "#f1e3d9", ink: "#3a2a2a", accent: "#bc4323", contrast: "#c9d6e2", layout: "spread", screen: "Watch the third map pin and the daily estimate at the bottom left. Moving Nishiki Market from Day 1 to Day 3 drops Day 1 from ¥3,800 to ¥1,300 and updates the map instantly without touching the LLM.", screenVideo: "/project-media/poreia/demo" },
  "physics-anything": { cover: { src: "/project-media/physics-anything/ball", video: true, at: "26% 100%" }, alt: "The measured path of a bouncing ball beside a notice that lands the same way", medium: "Drafting paper / measured path", paper: "#f7e4e0", ink: "#1b1f24", accent: "#c8321f", contrast: "#cfdcf7", layout: "spread" },
  "tartan-tickets": { cover: { src: "/project-media/tartan-tickets.webp", at: "100% 92%", zoom: 1.35 }, alt: "Tartan Tickets events page with the Scotty assistant panel open", medium: "Tartan red / one confirmation", paper: "#f3e4e1", ink: "#3d1a1a", accent: "#8f1d1d", contrast: "#cfe3d2", layout: "diptych", screen: "Local frontend build captured without the backend running (hence the empty event list). Notice the Scotty assistant drawer on the right: open for quick queries, locked behind server session auth for any refund." },
  companion: { cover: { src: "/project-media/companion/home", video: true, at: "70% 50%" }, alt: "A walk through Companion’s 3D family home at dusk: the snowy house, living room, kitchen and bedroom", medium: "3D home / scanned keepsakes", paper: "#f1ece4", ink: "#1f1d1a", accent: "#1e7a55", contrast: "#f3d9c4", layout: "spread", screen: "Walkthrough of the live web demo: step into the house, switch off the lamps, pick up Grandma’s mug, then visit the reading nook through the seasons and see how a photo becomes a keepsake.", screenVideo: "/project-media/companion/tour" },
  "ppe-motion": { cover: { src: "/project-media/motionsense-playback", video: true, at: "0% 50%" }, alt: "MSA G1 SCBA beside a measured change in hip range", medium: "Product photography / measured motion", paper: "#e6f1e9", ink: "#0f2a18", accent: "#007a2e", contrast: "#c6e8d0", layout: "spread", screen: "Synchronized 3D anatomy playback of subject S4 performing the deep squat with the G1 breathing tank (left) vs. pants and boots alone (right), each repetition time-aligned from start to finish.", screenVideo: "/project-media/motionsense-playback" },
  cloud: { cover: { src: "/project-media/cloud.webp", zoom: 1.03 }, alt: "Official service icons for AWS, Google Cloud and Azure under the title of the course projects", medium: "Service icons / three clouds", paper: "#dcecef", ink: "#14343b", accent: "#16707f", contrast: "#f3cf9c", layout: "spread" },
  handpick: { cover: { src: "/project-media/covers/handpick.webp" }, alt: "Handpick App Store screenshots on warm paper", medium: "Warm paper / one photo at a time", paper: "#f3eee6", ink: "#2d2724", accent: "#9c4a36", contrast: "#e6d6ec", layout: "sequence" },
  splendor: { cover: { src: "/project-media/splendor-v2.webp", at: "36% 45%", zoom: 1.45 }, alt: "AI concept: colored gems, brass tokens and blank cards on plum velvet", medium: "Velvet & gemstones", paper: "#ebe1e8", ink: "#402334", accent: "#704158", contrast: "#e3d9a4", layout: "spread", screen: "A live four-player game running locally, initialized mid-match through the test-state helper I built for Playwright E2E coverage." },
  "algo-explorer": { cover: { src: "/project-media/algo-explorer/lessons", video: true, at: "0% 50%" }, alt: "Four AlgoExplorer lessons playing beside their code: water between walls, shortest paths, N-Queens and merging lists", medium: "Interface / animated lessons", paper: "#e0e9f6", ink: "#203855", accent: "#315c97", contrast: "#f0bc8b", layout: "sequence", screen: "Play Container With Most Water, step back, then run it on your own numbers. The code line, picture and caption always show the same step. Finished problems are ticked off in the study list.", screenVideo: "/project-media/algo-explorer/demo" },
  "simple-db": { cover: { src: "/project-media/covers/simple-db.webp", at: "0% 0%" }, alt: "AI concept: green-tabbed archive cards with one coral record pulled forward", medium: "Paper archive / stored records", paper: "#e6e9dc", ink: "#2c4236", accent: "#456448", contrast: "#e8b3a0", layout: "diptych" },
  "petclinic-devops": { cover: { src: "/project-media/petclinic-grafana.webp", at: "0% 40%" }, alt: "AI concept: blue and terracotta linocut of a modular clinic with a dog and cat", medium: "Two-color linocut", paper: "#e2eaf2", ink: "#233e5f", accent: "#375d8b", contrast: "#edc5a5", layout: "sequence" },
  "333gle": { cover: { src: "/project-media/333gle.webp" }, alt: "AI concept: orange magnifying glass isolates a blue mark in a paper collage", medium: "Print collage / document search", paper: "#f1e8d6", ink: "#333129", accent: "#9f4924", contrast: "#c3d3ee", layout: "diptych", screen: "Archived capture of the C++ search page returning 44 ranked matches for \"hello\"." },
  xv6: { cover: { src: "/project-media/covers/xv6.webp", at: "0% 0%" }, alt: "AI concept: phosphor-green memory-like cells glowing through curved CRT glass", medium: "Phosphor / analog light", paper: "#18231c", ink: "#dfebd5", accent: "#aac985", contrast: "#384c31", layout: "spread" },
  "leetcode-clone": { cover: { src: "/project-media/leetcode-v2.webp", at: "0% 0%" }, alt: "AI concept: a yellow angular puzzle piece between graphite forms in a woodblock print", medium: "Woodblock / problem solving", paper: "#f0e9d7", ink: "#38362d", accent: "#7c601b", contrast: "#e9cc6e", layout: "spread", screen: "Reworked split-pane workspace solving Two Sum with live in-browser test cases parsed via Acorn." },
};

export const projectArtPath = (slug: PortfolioProjectSlug) => `/project-media/art-direction/${slug}-v1.webp`;
