import type { PortfolioProjectSlug } from "./portfolio-projects";

export type DiagramKind = "leases" | "throughput" | "buffer" | "transactions" | "operators" | "rules" | "frames" | "workspace" | "practice" | "content" | "search" | "kernel" | "itinerary-check" | "refund-gate" | "refund-recovery" | "model3d" | "capture-flow" | "task-detect" | "ppe-compare" | "splat-blocks";
export type CityFigureKind = "pipeline" | "unseen" | "seam" | "results" | "overlap" | "failure";
export type StudyVisual = {
  title: string;
  caption: string;
  capture?: string;
  crop?: { x: number; y: number; width: number; height: number };
  diagram?: DiagramKind;
  replay?: boolean;
  // Path without extension: <video>.mp4 and its still, <video>-poster.webp.
  video?: string;
  figure?: CityFigureKind;
  wide?: boolean;
};

type GallerySlug = Exclude<PortfolioProjectSlug, "handpick">;

export const projectScopeNotes: Record<GallerySlug, string> = {
  "city-3d": "Built solo on an M1 Pro with 16 GB of memory. The scenes shown are public datasets, the city is synthetic, and the demo runs locally rather than on a public site.",
  poreia: "Built solo. One model call per request, checked by code rather than by a second model. Itinerary quality has not been formally evaluated.",
  "tartan-tickets": "Team coursework on a starter codebase from the course staff; the repository is private. Refunds, session middleware, metrics, and load tests are my work. Other guardrails are teammates'.",
  companion: "A two-person hackathon MVP with a private repository. The landing page's user counts and rating are placeholder copy, and its object images are image-model renders, not app output.",
  "ppe-motion": "A team practicum for an industry sponsor. The repository and recordings are private, so the drawings here are schematic and contain no study data. The analysis is signal processing, not machine learning.",
  relay: "An AI-assisted systems study. The results are from local tests. Delivery is at least once, so external writes still need duplicate protection.",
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
    { title: "One sentence is enough", crop: { x: 20, y: 45.5, width: 60, height: 20 }, caption: "The prompt bar from the live home screen, with its placeholder trip." },
    { title: "Somewhere to start", crop: { x: 21.5, y: 67, width: 57, height: 23 }, caption: "Four example requests: a budget, a mood, a pace, a length." },
    { title: "Before a plan reaches the screen", diagram: "itinerary-check", caption: "Each reply is parsed, validated against the schema, and compared with the requested destination. A mismatch triggers one correction request." },
  ],
  "tartan-tickets": [
    { title: "Ask Scotty", crop: { x: 72.5, y: 30, width: 27, height: 60 }, caption: "The assistant panel on the events page. Signed-out visitors can chat but cannot refund." },
    { title: "Seven checks before money moves", diagram: "refund-gate", caption: "Every refund request passes these in order. Failing one stops the refund and reports why." },
    { title: "If the payment call fails", diagram: "refund-recovery", caption: "The order waits in refund-pending. A sweep asks the payment provider what happened, then finishes or undoes the refund." },
  ],
  companion: [
    { title: "An object worth keeping", crop: { x: 2, y: 42, width: 19, height: 34 }, caption: "A collectible from the landing page. This is an image-model render made for the mock-up." },
    { title: "Small things, kept", crop: { x: 73, y: 0, width: 16, height: 34 }, caption: "A keychain from the same page, also an image-model render." },
    { title: "From photo to model", diagram: "model3d", caption: "Submit the photo, poll the prediction, then download and convert once. Later requests read the cached file." },
  ],
  "ppe-motion": [
    { title: "From capture to comparison", diagram: "capture-flow", caption: "The steps an operator follows. The command line and the browser workspace call the same services." },
    { title: "Cutting a recording into tasks", diagram: "task-detect", caption: "A schematic of one continuous capture. Boundaries are proposed from movement and confirmed by the operator." },
    { title: "One change at a time", diagram: "ppe-compare", caption: "A comparison needs matched trials: the same subject, task, and protocol, with different gear." },
  ],
  relay: [
    { title: "A second worker takes over", replay: true, caption: "I sent SIGKILL during a two-second job. The lease expired at 0.943 s. A second worker claimed the same job 55 ms later, then finished at 3.003 s from enqueue." },
    { title: "Can a late worker overwrite the result?", diagram: "leases", caption: "The queue checks both the token and its expiry against database time. A retry can still repeat an external write, so a payment handler needs its own idempotency key." },
    { title: "Throughput and the cost of waiting", diagram: "throughput", caption: "I submitted 3,000 jobs per configuration on one machine, timing submission through queue drain. With one slot, p95 completion took about 44 seconds. The 12-slot run also changed process count, so one trial per setup cannot isolate the effect of either change." },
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
