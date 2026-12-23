import type { PortfolioProjectSlug } from "./portfolio-projects";

export type DiagramKind = "buffer" | "transactions" | "operators" | "rules" | "frames" | "workspace" | "practice" | "content" | "search" | "kernel" | "itinerary-check" | "refund-gate" | "refund-recovery" | "model3d" | "splat-blocks" | "pair-checks" | "motion-architecture" | "film-score";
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
  "city-3d": "Built solo on a 2021 M1 Pro (16 GB unified memory, 20 GB disk budget). Scenes come from public datasets, the city block is synthetic, and the upload demo runs locally.",
  poreia: "Recorded on a local production build using a hand-authored Kyoto sample. You can explore and edit the sample without signing in; generating and saving your own trips requires an account.",
  "ppe-motion": "Built by our CMU MSE practicum team for MSA Safety as an on-premise enterprise workstation app. Screens show real test trials with pseudonymous subject codes; the source is private.",
  "physics-anything": "Built solo, with commits written alongside coding agents. Material clips belong to their authors and are credited in the repository; only the measured points are included.",
  "tartan-tickets": "Four-person CMU Quality Management team on a course starter codebase (private repo). I owned Scotty's refund tool, session auth middleware, `@tartan/shared`, Prometheus/Grafana alerts, Playwright CUJs, and k6 load tests.",
  companion: "Six-person team hackathon MVP at PicCollage Innofest 2026 (Top 3 of 31 projects). Marketing keepsake renders are image-model visuals; the repository is private.",
  splendor: "Four-person CMU QA team project. The repo explicitly credits AI assistance for UI, art, initial scaffolding, and docs; I owned the Achievements subsystem, shared Playwright fixtures, CI, and AI-override tests.",
  "algo-explorer": "Built solo with React, TypeScript, Gemini, and OpenAI. Automated generator tests and checked tutor eval examples remain open on the roadmap.",
  "simple-db": "Database internals coursework on a Java teaching framework. Course JUnit tests live in the repo and were not rerun for this page.",
  "petclinic-devops": "CMU 17-636 DevOps extension around open-source Spring PetClinic. Archived captures show separate pipeline runs against the documented dev-container + Vagrant VM setup.",
  "333gle": "UW CSE 333 systems programming coursework built with course-provided scaffolding and static indexing libraries.",
  xv6: "Operating-systems coursework on MIT's RISC-V xv6 teaching kernel. Upstream kernel and lwIP sources belong to their original authors.",
  cypress: "Early full-stack workspace prototype. The refreshed landing page lists only implemented features; rich-text editing and AI summaries remain unbuilt.",
  "leetcode-clone": "Early full-stack coding-practice build. Submissions run in the browser via an Acorn AST extractor rather than an isolated remote judge.",
  cliphop: "Early full-stack social video app backed by Sanity CMS and Google OAuth; custom video transcoding and CDN engineering were intentionally left out of scope.",
};

// Crops refer to the existing project images, not additional product screens.
// Diagrams are explanatory drawings, not captures of running services.
export const projectVisuals: Record<GallerySlug, readonly StudyVisual[]> = {
  "city-3d": [
    { title: "Twelve isolated stages from video to browser", figure: "pipeline", wide: true, caption: "Each stage runs in its own subprocess to keep PyTorch and pycolmap's OpenMP runtimes from colliding. On Barn, every lime dot is one of 410 recovered cameras, a median 1.2 cm from the benchmark poses." },
    { title: "Held-out view the trainer never saw", figure: "unseen", wide: true, caption: "Drag the divider. One in eight Barn photos stayed out of training; this held-out view scores 29.20 dB (close to the 29.26 dB mean). Scene: Tanks and Temples, CC BY 4.0." },
    { title: "Four overlapping blocks fit inside 16 GB", diagram: "splat-blocks", caption: "Splitting the MatrixCity block cut peak memory from 45% to 37% while matching full-block PSNR. Each piece trains for 15,000 steps, trading 3.7x runtime for memory headroom." },
    { title: "Where the pieces join: per-pixel seam check", figure: "seam", wide: true, caption: "Aerial cameras tilt 30° off vertical, so per-photo border checks fail. Projecting rendered depth isolates pixels within 20 m of a join (lime outline), measuring a 0.38 dB penalty under the 0.5 dB target." },
    { title: "Measured runs on one M1 Pro", figure: "results", wide: true, caption: "Single-run scores on held-out views (higher PSNR/SSIM, lower LPIPS is better). Small deltas like 25.14 vs 25.24 dB sit inside run-to-run variance." },
    { title: "30% overlap cuts seam loss in half", figure: "overlap", caption: "At half the training steps (7,500), expanding block overlap from 10% to 30% dropped the seam gap from 0.90 to 0.42 dB and hit 25.33 dB in 44 minutes." },
    { title: "Where it breaks: thin camera coverage", figure: "failure", wide: true, caption: "The worst test view (17.4 dB) sees points covered by a median of 15 training images instead of 35. Training the block in one piece scored worse (15.1 dB), clearing the block cuts as the culprit." },
    { title: "Real-world capture: Barn", video: "/project-media/city-3d/barn", caption: "Reconstructed from 410 walk-around photos (2.50M splats, 29.26 dB). Scene: Tanks and Temples, CC BY 4.0." },
    { title: "Memory calibration scene: Garden", video: "/project-media/city-3d/garden", caption: "185 photos (1.88M splats) used to calibrate the 2.5M per-block splat cap and streaming frame-time budget. Scene: Mip-NeRF 360." },
  ],
  poreia: [
    { title: "Fix a bad lunch without regenerating the trip", wide: true, capture: "/project-media/poreia/before.webp", after: "/project-media/poreia/after.webp", caption: "Drag across Day 1. Notice how moving Nishiki Market off Day 1 collapses the river backtrack and re-zooms the Leaflet map instantly, with zero model calls." },
    { title: "One itinerary model drives photos, schedule, and map", capture: "/project-media/poreia/day.webp", caption: "Flip through stops in visit order, jump ahead from the schedule, or switch to the map. Every surface reads the same ordered activity array." },
    { title: "Costs move with the stop automatically", capture: "/project-media/poreia/budget.webp", caption: "Once Nishiki Market moves to Day 3, its ¥2,500 estimate shifts automatically while the three-day ¥10,800 activity total stays intact." },
    { title: "Schema and destination-drift gate in the Worker", wide: true, diagram: "itinerary-check", caption: "Every generation passes Zod validation and destination-token matching inside provider.ts, with at most one corrective retry if the city drifts." },
  ],
  // Real trials from the project's test recordings, captured in the MotionSense workspace.
  // Subjects appear only as codes.
  "ppe-motion": [
    { title: "One continuous capture, human-confirmed cuts", capture: "/project-media/motionsense-processing.webp", caption: "Subject S4's recording segmented into ten exercises above the joint-activity heat map. Automated cuts stay proposals until an operator reviews and confirms them." },
    { title: "Same person, two sets of gear, no fake score", capture: "/project-media/motionsense-compare.webp", caption: "Degrees more (blue) or less (brown) joint range in pants and boots vs. with the G1 breathing tank added. Descriptive deltas, with no artificial overall score." },
    { title: "Seven checks before two trials can meet", diagram: "pair-checks", caption: "All seven domain checks run before pairing two recordings and report every failure at once." },
    { title: "Pooling upward across a full study", capture: "/project-media/motionsense-study.webp", caption: "Two subjects, baseline vs. pants and boots. Small counts track how many subjects shifted in the same direction rather than claiming statistical proof from n = 2." },
    { title: "On-premise architecture with enforced boundaries", diagram: "motion-architecture", caption: "One DDD bounded context in the center, MVNX isolated in adapters/xsens, and pytest boundary tests blocking any outward dependency." },
  ],
  "physics-anything": [
    { title: "One drop, from clip to interface", video: "/project-media/physics-anything/measure", wide: true, caption: "The clip is a ball rendered in Blender with the bounce measured from the real one. The notice on the right follows the same curve." },
    { title: "Right about half the time, and honest about the rest", diagram: "film-score", wide: true, caption: "Three clicks on each of ten real clips, before and after the reader learned to follow colour and time floor hits." },
    { title: "The browser’s default ease beside the measured ball", video: "/project-media/physics-anything/ease-vs-ball", wide: true, caption: "Both notices drop at the same moment for the same 900 ms. One slides to a stop; the other lands." },
  ],
  "tartan-tickets": [
    { title: "Chat is open; refunds require a server session", crop: { x: 72.5, y: 30, width: 27, height: 60 }, caption: "Scotty sits on the events page for quick lookups, but attachSessionUser rejects unauthenticated refund calls at the gateway before the tool runs." },
    { title: "Seven deterministic checks before money moves", diagram: "refund-gate", caption: "Even if a user tries prompt injection or fake confirmation, every refund request passes these seven server-side checks in order." },
    { title: "Write-ahead state and reconciliation on failure", wide: true, diagram: "refund-recovery", caption: "The DB commits refund_pending before calling TartanPay with an idempotency key; a reconciliation sweep resolves any stuck order instead of guessing." },
  ],
  companion: [
    { title: "One object, before the whole shelf", capture: "/project-media/companion/companion-hero.webp", caption: "Opening screen of the web demo: one keepsake resolves into focus while the rest of the collection orbits behind it." },
    { title: "A reading nook that shifts with the seasons", video: "/project-media/specimens/companion-room", caption: "The Blender reading nook lit across winter, spring, summer, and autumn sunsets." },
    { title: "Instant browser scanning without inventing a fake back", capture: "/project-media/companion/companion-scan.webp", caption: "On-device cutout extruded via silhouette distance field: fast, private, and honest about what the camera actually saw." },
    { title: "Showing the scan loop in three beats", capture: "/project-media/companion/companion-stages.webp", caption: "Dithered capture, shaping orb, and finished keepsake (marketing renders created for the landing layout)." },
    { title: "The iOS pipeline and clean-architecture API", diagram: "model3d", caption: "Meshy 6 via Wavespeed returns a GLB that the API converts to USDZ once and caches for repeat iOS loads." },
  ],
  splendor: [
    { title: "One authoritative board state", crop: { x: 19.5, y: 22, width: 58, height: 55 }, caption: "Four-player mid-game board: three card tiers, noble tiles, and gem costs rendered from the server's DTO snapshot." },
    { title: "Live turn and token tracking", crop: { x: 79, y: 7, width: 20, height: 60 }, caption: "Player panel beside the board keeping active turn, token counts, and bonuses synchronized over Socket.IO." },
    { title: "Domain commands guard every mutation", wide: true, diagram: "rules", caption: "Every player action passes through a GameCommand before mutating shared state, making rules testable without sockets." },
  ],
  "algo-explorer": [
    { title: "Every step is a typed frame", crop: { x: 12, y: 35, width: 48, height: 54 }, caption: "Completed A* path on the grid: start, goal, walls, visited frontier, and reconstructed path are all driven by a pure GridFrame snapshot." },
    { title: "Ask about the exact frame on screen", crop: { x: 73, y: 7, width: 27, height: 93 }, caption: "The resizable tutor panel sits right beside the paused grid so learners never have to copy-paste state into a separate chat window." },
    { title: "Shared state feeds both UI and tutor", diagram: "frames", caption: "The active frame's algorithm, state snapshot, and question are packaged into the system prompt for either Gemini or OpenAI." },
  ],
  cloud: [
    { title: "Autoscaling on AWS", arch: "autoscale", caption: "Replacing low-signal CPU alarms (<12% at peak) with request-count-per-target alarms and an 1,800 s cooldown kept instance hours under budget." },
    { title: "Containers on Google Cloud and Azure", arch: "containers", caption: "One Helm chart deploys three Spring Boot services to both GKE and AKS behind Azure Front Door, updated via GitHub Actions." },
    { title: "PageRank with Spark", arch: "pagerank", caption: "Single-join iterations, grouping before summing, and 10 × 2-core executors ranked 1M users across 565M follow edges on EMR." },
    { title: "Databases and a Redis lock", arch: "databases", caption: "Terraform-managed MySQL, Cosmos DB, and Redis on Azure, releasing locks safely with WATCH/MULTI/EXEC when Lua scripts were disallowed." },
    { title: "A social network on three databases", arch: "social", caption: "Timeline reads join MySQL, Neo4j, and MongoDB, surviving 50% grader-injected failures via 20 immediate retries and 300+ follower caching." },
    { title: "Ride matching with Kafka and Flink", arch: "stream", caption: "RocksDB checkpoints to HDFS recovered a killed Flink job in 61 s, while profiling exposed 2-vCPU m4.large saturation behind 448k consumer lag." },
    { title: "Taxi fares with machine learning", arch: "fares", caption: "Cloud Run Jobs trained XGBoost models served via Vertex AI, wired into both a GCP voice pipeline and a LangGraph + Gemini RAG agent." },
  ],
  "simple-db": [
    { title: "4 KiB pages cached behind getPage()", diagram: "buffer", caption: "BufferPool acquires locks before checking its ConcurrentHashMap cache and evicting a page when full." },
    { title: "Commit flushes; abort reloads from disk", diagram: "transactions", caption: "Paired with LockerManager's BFS wait-for deadlock detector, both paths leave locks and disk pages consistent." },
    { title: "Operators pull tuples from stored pages", diagram: "operators", caption: "How filters, joins, and aggregates flow down through the buffer pool to heap files." },
  ],
  "petclinic-devops": [
    { title: "Container CI deploying to a host Vagrant VM", capture: "/project-media/petclinic-pipeline.webp", caption: "Blue Ocean shows two green nine-stage runs triggered by source pushes, building in the dev container and deploying via Ansible over SSH to the host VM." },
    { title: "Static gate first, live DAST second", capture: "/project-media/petclinic-sonar.webp", caption: "SonarQube passed at 90.3% JaCoCo coverage and 10 code smells; afterwards, Jenkins boots the JAR on port 8082 so OWASP ZAP can test the running app." },
    { title: "Jenkins was up. Builds were still failing.", capture: "/project-media/petclinic-grafana.webp", caption: "Grafana exposes two failed builds and one aborted build in 24 hours even with Jenkins online. Pipeline outcome metrics catch failures that bare uptime checks miss." },
  ],
  "333gle": [
    { title: "Raw HTTP served from C++", crop: { x: 34, y: 0, width: 35, height: 32 }, caption: "The search form rendered directly from C++ string templates over an accepted TCP connection." },
    { title: "Ranked matches from the inverted index", crop: { x: 0, y: 37, width: 57, height: 60 }, caption: "Querying \"hello\" returns 44 ranked document hits from the prebuilt course index libraries." },
    { title: "IPv6 socket to 100-thread pool", diagram: "search", caption: "Accepting connections on AF_INET6 and dispatching work across a pthread worker pool checked with Valgrind." },
  ],
  xv6: [
    { title: "Crossing from user space into the kernel", diagram: "kernel", caption: "Tracing a command across usys.S and the RISC-V trap handler into process, memory, and file subsystems." },
    { title: "Running Unix utilities in QEMU", crop: { x: 0, y: 27, width: 39, height: 71 }, caption: "Archived terminal capture from the xv6 shell; included as visual context rather than a new benchmark run." },
    { title: "What the kernel tracks per process", diagram: "operators", caption: "Address space, open file descriptors, and saved registers managed inside MIT's teaching kernel." },
  ],
  cypress: [
    { title: "An honest landing page", crop: { x: 18, y: 17, width: 64, height: 52 }, caption: "Reworked hero listing only what the prototype ships, with the unbuilt editor and AI claims removed." },
    { title: "Account and workspace shell", diagram: "workspace", caption: "Schematic of the implemented auth, workspace creation wizard, and dashboard sidebar." },
    { title: "Typed PostgreSQL schema in Drizzle", diagram: "content", caption: "Users, workspaces, and collaborators tables modeled in Drizzle ORM on top of Supabase." },
  ],
  "leetcode-clone": [
    { title: "Problem spec beside the editor", crop: { x: 0, y: 7, width: 50, height: 60 }, caption: "Left pane holds the statement, examples, and constraints with keyboard navigation between problems." },
    { title: "Acorn AST extraction and live test cases", crop: { x: 50, y: 7, width: 50, height: 93 }, caption: "Parsing submissions with acorn extracts the user's function cleanly before running bundled test cases in the browser." },
    { title: "Tight local practice loop", diagram: "practice", caption: "Split-pane layout keeping problem description, editor, and test feedback visible together." },
  ],
  cliphop: [
    { title: "Hover-playable video cards", crop: { x: 42, y: 12, width: 47, height: 56 }, caption: "Each post pairs the video player and timeline scrubbing with creator attribution, likes, and comments." },
    { title: "Topic filtering beside the feed", crop: { x: 11.5, y: 18, width: 28, height: 42 }, caption: "Topic chips and creator search slice the Sanity dataset without breaking feed navigation." },
    { title: "Relational social graph on Sanity", diagram: "content", caption: "Creators, videos, follows, reactions, and messages modeled as linked Sanity documents." },
  ],
};
