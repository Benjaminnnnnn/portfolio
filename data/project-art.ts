import type { PortfolioProjectSlug } from "./portfolio-projects";

type ProjectArt = {
  alt: string;
  medium: string;
  paper: string;
  ink: string;
  accent: string;
  contrast: string;
  layout: "spread" | "diptych" | "sequence";
  screen?: string;
  // A recording of the interface, shown in place of the still capture.
  screenVideo?: string;
};

// Editorial concepts are separate from project.cover, the real interface capture.
// Prompts and provenance: docs/project-art-prompts.json.
export const projectArt: Record<PortfolioProjectSlug, ProjectArt> = {
  "city-3d": { alt: "Aerial view of a reconstructed city block", medium: "Gaussian splats / aerial survey", paper: "#e3e7ee", ink: "#1f2836", accent: "#4c6fae", contrast: "#d9e3b4", layout: "spread", screen: "One real upload on a MacBook Pro: the public Barn photos, played as a 41-second video. It took 10 min 41 s, sped up about 60 times here. The last part flies the finished scene. The frame rate on screen is the recorder's.", screenVideo: "/project-media/city-3d/demo" },
  poreia: { alt: "A three-day Kyoto itinerary beside a photograph of Fushimi Inari", medium: "Interactive trip planner", paper: "#f1e3d9", ink: "#3a2a2a", accent: "#bc4323", contrast: "#c9d6e2", layout: "spread", screen: "Watch the third pin. Moving Nishiki Market off Day 1 brings that day’s estimate down from ¥3,800 to ¥1,300. The ¥2,500 follows lunch to Day 3.", screenVideo: "/project-media/poreia/demo" },
  "tartan-tickets": { alt: "Tartan Tickets events page with the Scotty assistant panel open", medium: "Tartan red / one confirmation", paper: "#f3e4e1", ink: "#3d1a1a", accent: "#8f1d1d", contrast: "#cfe3d2", layout: "diptych", screen: "A local build of the frontend with no backend running, so the event list is empty. The Scotty panel shows its greeting and quick actions." },
  companion: { alt: "Companion’s reading nook at a snowy sunset, with keepsakes on the desk", medium: "3D room / scanned keepsakes", paper: "#f1ece4", ink: "#1f1d1a", accent: "#1e7a55", contrast: "#f3d9c4", layout: "spread", screen: "A local build of the redesigned landing page: the hero, the 3D room in two seasons, scanning a sample, then the photo-to-keepsake stages.", screenVideo: "/project-media/companion/tour" },
  "ppe-motion": { alt: "MSA G1 SCBA beside a measured change in hip range", medium: "Product photography / measured motion", paper: "#e6f1e9", ink: "#0f2a18", accent: "#007a2e", contrast: "#c6e8d0", layout: "spread", screen: "Subject S4 doing the deep squat with the breathing tank (left) and in pants and boots alone (right), each repetition lined up from start to finish.", screenVideo: "/project-media/motionsense-playback" },
  cloud: { alt: "Official service icons for AWS, Google Cloud and Azure under the title of the course projects", medium: "Service icons / three clouds", paper: "#dcecef", ink: "#14343b", accent: "#16707f", contrast: "#f3cf9c", layout: "spread" },
  handpick: { alt: "Handpick App Store screenshots on warm paper", medium: "Warm paper / one photo at a time", paper: "#f3eee6", ink: "#2d2724", accent: "#9c4a36", contrast: "#e6d6ec", layout: "sequence" },
  splendor: { alt: "AI concept: colored gems, brass tokens and blank cards on plum velvet", medium: "Velvet & gemstones", paper: "#ebe1e8", ink: "#402334", accent: "#704158", contrast: "#e3d9a4", layout: "spread", screen: "A real four-player game running on a local build, mid-game tokens set through the test-state endpoint." },
  "algo-explorer": { alt: "AI concept: orange thread exploring a folded blue paper maze", medium: "Cut paper / path study", paper: "#e0e9f6", ink: "#203855", accent: "#315c97", contrast: "#f0bc8b", layout: "sequence", screen: "The reworked UI after an A* run: the finished path beside the tutor panel." },
  "simple-db": { alt: "AI concept: green-tabbed archive cards with one coral record pulled forward", medium: "Paper archive / stored records", paper: "#e6e9dc", ink: "#2c4236", accent: "#456448", contrast: "#e8b3a0", layout: "diptych" },
  "petclinic-devops": { alt: "AI concept: blue and terracotta linocut of a modular clinic with a dog and cat", medium: "Two-color linocut", paper: "#e2eaf2", ink: "#233e5f", accent: "#375d8b", contrast: "#edc5a5", layout: "sequence" },
  "333gle": { alt: "AI concept: orange magnifying glass isolates a blue mark in a paper collage", medium: "Print collage / document search", paper: "#f1e8d6", ink: "#333129", accent: "#9f4924", contrast: "#c3d3ee", layout: "diptych", screen: "The original search interface and captured results." },
  xv6: { alt: "AI concept: phosphor-green memory-like cells glowing through curved CRT glass", medium: "Phosphor / analog light", paper: "#18231c", ink: "#dfebd5", accent: "#aac985", contrast: "#384c31", layout: "spread" },
  cypress: { alt: "AI concept: plum and chartreuse folded documents form a branching paper sculpture", medium: "Folded paper / workspace study", paper: "#e9e0ef", ink: "#49324e", accent: "#71537b", contrast: "#dbe0ad", layout: "diptych", screen: "The reworked landing page, which now lists only implemented features." },
  "leetcode-clone": { alt: "AI concept: a yellow angular puzzle piece between graphite forms in a woodblock print", medium: "Woodblock / problem solving", paper: "#f0e9d7", ink: "#38362d", accent: "#7c601b", contrast: "#e9cc6e", layout: "spread", screen: "The reworked dark workspace with a Two Sum solution in the editor." },
  cliphop: { alt: "AI concept: three skateboard exposures in a hot-pink and mint zine collage", medium: "Motion collage / short clips", paper: "#f2e0e7", ink: "#4d293c", accent: "#963d68", contrast: "#bfe4d5", layout: "sequence", screen: "The reworked night feed, reading posts from the project's Sanity dataset." },
};

export const projectArtPath = (slug: PortfolioProjectSlug) => `/project-media/art-direction/${slug}-v1.webp`;
