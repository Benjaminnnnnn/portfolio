import type { PortfolioProjectSlug } from "./portfolio-projects";

export type DiagramKind = "buffer" | "transactions" | "operators" | "rules" | "frames" | "workspace" | "practice" | "content" | "search" | "kernel" | "itinerary-check" | "refund-gate" | "refund-recovery" | "model3d" | "splat-blocks" | "pair-checks" | "motion-architecture";
export type ArchKind = "autoscale" | "containers" | "pagerank" | "databases" | "social" | "stream" | "fares";
export type CityFigureKind = "pipeline" | "unseen" | "seam" | "results" | "overlap" | "failure";
export type StudyVisual = {
  title: string;
  caption: string;
  capture?: string;
  after?: string;
  crop?: { x: number; y: number; width: number; height: number };
  diagram?: DiagramKind;
  // Path without extension: <video>.mp4 and its still, <video>-poster.webp.
  video?: string;
  figure?: CityFigureKind;
  // A Google Cloud-style architecture drawing (components/CloudArchitecture).
  arch?: ArchKind;
  wide?: boolean;
};

type GallerySlug = Exclude<PortfolioProjectSlug, "handpick">;

export const projectScopeNotes: Partial<Record<GallerySlug, string>> = {
  "city-3d": "Built solo on an M1 Pro with 16 GB of memory. The scenes shown are public datasets, the city is synthetic, and the demo runs locally rather than on a public site.",
  poreia: "I recorded this walkthrough in a local build using a sample trip. You can explore and edit it without an account. Generating and saving your own trip requires sign-in.",
  "ppe-motion": "Built by a CMU team for MSA Safety. The screens show real trials from the project’s test recordings, with subjects identified only by code. The source is private.",
  "tartan-tickets": "Team coursework on a starter codebase from the course staff; the repository is private. Refunds, session middleware, metrics, and load tests are my work. Other guardrails are teammates'.",
  companion: "Built by a two-person team in a hackathon week. The redesign shown here is a local build that is not deployed yet, so the live demo still shows the earlier page. The keepsake images are image-model renders. The repository is private.",
  splendor: "Built by a four-person team. The repository credits AI assistance for the interface, art, initial infrastructure, and documentation.",
  "algo-explorer": "The tutor connects to Gemini and OpenAI. Algorithm tests and checked examples for its explanations are still needed.",
  "simple-db": "Coursework built on a teaching framework. The repository includes tests; they have not been rerun for this page.",
  "petclinic-devops": "A course extension of the open-source Spring PetClinic app. These archived screenshots show separate runs. The VM workflow is documented in the repository.",
  "333gle": "UW CSE 333 coursework. The repository includes course-provided code and indexing libraries.",
  xv6: "Coursework on the existing xv6 teaching kernel. The upstream kernel and included networking code belong to their original authors.",
  cypress: "A workspace prototype with accounts and navigation. The reworked landing page lists only implemented features; AI features remain unfinished.",
  "leetcode-clone": "A coding-practice clone. It does not establish a production-grade isolated code-execution service.",
  cliphop: "The project covers feeds, profiles, and publishing with Sanity. Video encoding and large-scale media delivery are outside its scope.",
};

// Crops refer to the existing project images, not additional product screens.
// Diagrams are explanatory drawings, not captures of running services.
export const projectVisuals: Record<GallerySlug, readonly StudyVisual[]> = {
  "city-3d": [
    { title: "From a video to a web page", figure: "pipeline", wide: true, caption: "Frames, cameras and the viewer show Barn. Blocks and splats show the city, cut along the lines drawn here. Each lime dot is one of Barn's 410 recovered camera positions, a median 1.2 cm from the benchmark's own." },
    { title: "A photo the model never saw", figure: "unseen", wide: true, caption: "Drag to compare. One in eight Barn photos was kept out of training for testing. This one scores 29.20 dB, close to the 29.26 dB average. Scene: Tanks and Temples, CC BY 4.0." },
    { title: "Four pieces, one city block", diagram: "splat-blocks", caption: "The same block trained whole and in four. Each piece gets the full 15,000 steps, which is why four take longer." },
    { title: "Where the pieces join", figure: "seam", caption: "A test view of the city. The lime outline marks everything within 20 m of a join. Pixels there lose 0.38 dB more than in the one-piece run." },
    { title: "Results", figure: "results", wide: true, caption: "Average over test images kept out of training. Higher is better for PSNR and SSIM, lower for LPIPS. Each row is a single run, so small gaps such as 25.14 against 25.24 dB may be noise." },
    { title: "More overlap, cleaner joins", figure: "overlap", caption: "The city block in four pieces at 7,500 steps each. Sharing 30% instead of 10% between neighbours cuts the loss by more than half." },
    { title: "Where it breaks", figure: "failure", caption: "The worst test view, at 17.4 dB. Its scenery appears in a median of 15 training images, against 35 for the middle test view. Training in one piece did worse here, at 15.1 dB, which points to thin coverage rather than the cut." },
    { title: "A real building", video: "/project-media/city-3d/barn", caption: "Rebuilt from 410 photos, 2.5 million splats. Scene: Barn, Tanks and Temples, CC BY 4.0." },
    { title: "A garden table", video: "/project-media/city-3d/garden", caption: "Rebuilt from 185 photos, 1.9 million splats. Scene: garden, Mip-NeRF 360." },
  ],
  poreia: [
    { title: "Day 1 with and without the Nishiki Market detour", wide: true, capture: "/project-media/poreia/before.webp", after: "/project-media/poreia/after.webp", caption: "Drag across Day 1 to compare the two plans. The map zooms to fit the remaining stops. The lines show visit order, not walking directions." },
    { title: "Find the next stop on foot", capture: "/project-media/poreia/day.webp", caption: "Swipe through photos to follow the day in order. Tap a stop in the schedule to jump ahead, or switch to the map to see where it is." },
    { title: "Keep the cost with the plan", capture: "/project-media/poreia/budget.webp", caption: "Day 3 now includes lunch between the shrine and tea. The budget shows what changed for each day and what the whole trip still costs in activities." },
  ],
  // Real trials from the project's test recordings, captured in the MotionSense workspace.
  // Subjects appear only as codes.
  "ppe-motion": [
    { title: "One recording, ten exercises", capture: "/project-media/motionsense-processing.webp", caption: "Subject S4’s recording, cut into ten exercises. The heat map shows which body parts moved in each one." },
    { title: "The same person in two sets of gear", capture: "/project-media/motionsense-compare.webp", caption: "How many degrees more (blue) or less (brown) each joint moved in pants and boots than with the breathing tank added." },
    { title: "Only fair comparisons count", diagram: "pair-checks", caption: "All seven checks run before two recordings are compared." },
    { title: "Looking across a whole study", capture: "/project-media/motionsense-study.webp", caption: "Two subjects, no gear against pants and boots. The small counts show how many people changed the same way." },
    { title: "How it’s built", diagram: "motion-architecture", caption: "The rules sit in the middle. Everything else plugs in from the edges." },
  ],
  "tartan-tickets": [
    { title: "Ask Scotty", crop: { x: 72.5, y: 30, width: 27, height: 60 }, caption: "The assistant panel on the events page. Signed-out visitors can chat but cannot refund." },
    { title: "Seven checks before money moves", diagram: "refund-gate", caption: "Every refund request passes these in order. Failing one stops the refund and reports why." },
    { title: "If the payment call fails", diagram: "refund-recovery", caption: "The order waits in refund-pending. A sweep asks the payment provider what happened, then finishes or undoes the refund." },
  ],
  companion: [
    { title: "One thing, front and centre", capture: "/project-media/companion/companion-hero.webp", caption: "The landing page’s first screen, from a local build." },
    { title: "A room that keeps changing", video: "/project-media/specimens/companion-room", caption: "The same desk through the year, at sunset." },
    { title: "Scan it in the browser", capture: "/project-media/companion/companion-scan.webp", caption: "A sample scan, ready to name and place." },
    { title: "From photo to keepsake", capture: "/project-media/companion/companion-stages.webp", caption: "Snap, shape, keep." },
    { title: "How a photo becomes a model", diagram: "model3d", caption: "Submit the photo, poll the prediction, then download and convert once. Later requests read the cached file." },
  ],
  splendor: [
    { title: "The shared board", crop: { x: 19.5, y: 22, width: 58, height: 55 }, caption: "Detail from the four-player game: card costs, bonuses, and the three decks." },
    { title: "Whose turn is it?", crop: { x: 79, y: 7, width: 20, height: 60 }, caption: "The player panel keeps the current turn and every player's tokens beside the board." },
    { title: "Checking a move", diagram: "rules", caption: "Rule checks happen before an accepted move changes shared game state." },
  ],
  "algo-explorer": [
    { title: "Pause on a frame", crop: { x: 12, y: 35, width: 48, height: 54 }, caption: "The finished A* path. Start, goal, walls and the rebuilt path have different marks." },
    { title: "Ask beside the grid", crop: { x: 73, y: 7, width: 27, height: 93 }, caption: "The tutor panel stays beside the active visualization. This is a crop of the same screen." },
    { title: "What the tutor receives", diagram: "frames", caption: "The active frame gives the question a specific algorithm state to refer to." },
  ],
  cloud: [
    { title: "Autoscaling on AWS", arch: "autoscale", caption: "The web service adds an EC2 server when traffic increases. It removes the server when traffic decreases." },
    { title: "Containers on Google Cloud and Azure", arch: "containers", caption: "Three Java services run in containers on two Kubernetes clusters: GKE on Google Cloud and AKS on Azure." },
    { title: "PageRank with Spark", arch: "pagerank", caption: "Spark calculates a rank for each of 1 million users from 565 million follow links." },
    { title: "Databases and a Redis lock", arch: "databases", caption: "One Java program uses three managed databases on Azure. A Redis lock stops two clients from changing the same record at the same time." },
    { title: "A social network on three databases", arch: "social", caption: "Each timeline page needs data from three databases. The backend reads all three and puts the results together." },
    { title: "Ride matching with Kafka and Flink", arch: "stream", caption: "A Flink job reads a stream of driver and rider events. It matches each ride request to a driver." },
    { title: "Taxi fares with machine learning", arch: "fares", caption: "A model predicts New York taxi fares. A voice app and a chat agent use the model." },
  ],
  "simple-db": [
    { title: "Inside the buffer pool", diagram: "buffer", caption: "Conceptual cache example. The default page size in BufferPool is 4 KiB." },
    { title: "Two ways to finish", diagram: "transactions", caption: "Commit writes dirty pages; abort restores pages from disk. Both release locks." },
    { title: "Below a query", diagram: "operators", caption: "A conceptual operator tree showing how a query reaches stored pages." },
  ],
  "petclinic-devops": [
    { title: "From a commit to the VM", capture: "/project-media/petclinic-pipeline.webp", caption: "Jenkins built the application in a development container. Ansible deployed the artifact to a Vagrant VM on the host. Blue Ocean shows two successful runs, one triggered by a source change." },
    { title: "What did the quality gate check?", capture: "/project-media/petclinic-sonar.webp", caption: "This SonarQube analysis passed with 90.3% coverage and ten code smells. Static analysis can flag code issues before deployment. OWASP ZAP covered a different question by exercising the running application." },
    { title: "Jenkins was up. Builds still failed.", capture: "/project-media/petclinic-grafana.webp", caption: "The Grafana snapshot shows Jenkins online with two failed builds and one aborted build in the preceding 24 hours. Monitoring only the health of the server would have missed those failures." },
  ],
  "333gle": [
    { title: "A query in the browser", crop: { x: 34, y: 0, width: 35, height: 32 }, caption: "The search form from the existing application screenshot." },
    { title: "Matching documents", crop: { x: 0, y: 37, width: 57, height: 60 }, caption: "Results for “hello” in the captured example. The page reports 44 matches." },
    { title: "Serving a request", diagram: "search", caption: "A connection is assigned to the thread pool; query handling reads the prepared index." },
  ],
  xv6: [
    { title: "From shell to kernel", diagram: "kernel", caption: "A conceptual view of the teaching kernel. It does not represent a new operating system authored from scratch." },
    { title: "Files in the shell", crop: { x: 0, y: 27, width: 39, height: 71 }, caption: "Detail from the existing terminal image. This older capture is not evidence of a new RISC-V test run." },
    { title: "Processes and resources", diagram: "operators", caption: "A simplified resource hierarchy for studying the kernel, not a runtime trace." },
  ],
  cypress: [
    { title: "The entry page", crop: { x: 18, y: 17, width: 64, height: 52 }, caption: "The reworked hero. Its feature list names only what the prototype implements." },
    { title: "Workspace navigation", diagram: "workspace", caption: "A schematic of the implemented account, workspace, and dashboard areas. This is not an editor screenshot." },
    { title: "The data layer", diagram: "content", caption: "Next.js, Supabase, and Drizzle support the workspace prototype. AI features remain unfinished." },
  ],
  "leetcode-clone": [
    { title: "Read the problem", crop: { x: 0, y: 7, width: 50, height: 60 }, caption: "The problem description and first example from the workspace capture." },
    { title: "Code and test cases", crop: { x: 50, y: 7, width: 50, height: 93 }, caption: "The editor and test panel from the same screenshot. Test cases run in the browser, not an isolated server." },
    { title: "A practice workspace", diagram: "practice", caption: "The layout keeps the problem, solution, and feedback within one view." },
  ],
  cliphop: [
    { title: "A clip in the feed", crop: { x: 42, y: 12, width: 47, height: 56 }, caption: "A post groups its creator, video, and reactions." },
    { title: "Browse by topic", crop: { x: 11.5, y: 18, width: 28, height: 42 }, caption: "Topic navigation from the reworked feed." },
    { title: "Clips and creators", diagram: "content", caption: "A conceptual view of the content stored through Sanity." },
  ],
};
