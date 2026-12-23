import { systemsProjects } from "./systems-projects";

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectChapter = {
  eyebrow: string;
  title: string;
  body: readonly string[];
};

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  context: string;
  headline: string;
  summary: string;
  cover: string;
  coverAlt: string;
  coverCaption?: string;
  accent: string;
  stack: readonly string[];
  sourceUrl: string;
  // "pending": will be published. "private": course, team, or sponsor repository.
  sourceStatus?: "pending" | "private";
  // A research-style opening for the case study: descriptive title, one finding, its numbers.
  study?: { title: string; finding: string; figures: { value: string; label: string }[] };
  // A problem-first opening with public figures, then the case for the work.
  problem?: { statement: string; figures: readonly ProjectMetric[] };
  value?: readonly { title: string; body: string }[];
  demoUrl?: string;
  metrics: readonly ProjectMetric[];
  chapters: readonly ProjectChapter[];
  evidence?: readonly { label: string; href: string }[];
};

export const projectOrder = [
  "city-3d", "handpick",
  "poreia", "ppe-motion", "cloud",
  "physics-anything", "companion",
  "tartan-tickets", "splendor", "algo-explorer",
  "simple-db", "petclinic-devops",
  "333gle", "xv6", "cypress",
  "leetcode-clone", "cliphop",
] as const;

export const portfolioProjects = {
  ...systemsProjects,
  "city-3d": {
    slug: "city-3d",
    title: "city-3d",
    category: "3D reconstruction",
    context: "Solo research · $0 on a 16 GB laptop",
    headline: "Walk around a place once, then fly through it in the browser.",
    summary:
      "I wanted to see how far a 3D Gaussian Splatting pipeline could go on a single 2021 M1 Pro with 16 GB of unified memory, 20 GB of disk, and zero cloud GPU spend. I built a 12-stage CLI that recovers camera poses, trains an aerial city block in overlapping pieces, merges them back together, and streams the result into a three.js viewer.",
    cover: "/project-media/city-3d/demo-poster.webp",
    coverAlt: "The city-3d upload page: a progress list beside a 3D view of a barn",
    accent: "#4c6fae",
    study: {
      title: "A city block in 3D, trained on a 16 GB laptop",
      finding:
        "Training a MatrixCity block in four overlapping pieces matched a single-block run on image quality (25.24 vs 25.14 dB) while dropping peak memory from 7.7 to 6.4 GB. The catch was runtime (2 hours vs 32 minutes) and noisy 3D surface geometry.",
      figures: [
        { value: "25.24 dB", label: "PSNR in four pieces, vs 25.14 dB in one" },
        { value: "6.4 GB", label: "peak memory in four pieces, vs 7.7 GB in one" },
        { value: "0.38 dB", label: "extra loss within 20 m of a seam (target < 0.5 dB)" },
      ],
    },
    stack: ["Python", "COLMAP", "Gaussian splatting", "Brush", "PyTorch", "three.js", "Spark", "TypeScript"],
    sourceUrl: "https://github.com/Benjaminnnnnn/city-3d",
    sourceStatus: "private",
    metrics: [
      { value: "25.24 dB", label: "city block trained in four pieces, against 25.14 dB in one" },
      { value: "37%", label: "peak memory in four pieces, against 45% in one" },
      { value: "2.7 MB", label: "fetched before the first frame of the city block" },
    ],
    chapters: [
      {
        eyebrow: "01 / Pipeline and isolation",
        title: "Keep every brittle stage in its own process.",
        body: [
          "Early on, importing PyTorch and pycolmap in the same Python process crashed immediately because the two libraries ship conflicting OpenMP runtimes. Homebrew's COLMAP 4.2.1 also crashed inside its vocabulary-tree matcher. I turned the pipeline into twelve standalone commands (`city3d <stage> --config <run>.yaml`), each running in its own subprocess, with matching routed through pycolmap.",
          "The upload demo drops blurry and redundant frames before COLMAP runs. On the Tanks and Temples Barn scene, all 410 photos registered into one model with 0.59 px reprojection error, landing a median 1.2 cm (2.3 cm worst case) from the benchmark's published camera positions.",
        ],
      },
      {
        eyebrow: "02 / Partitioning and seams",
        title: "Measure seams per pixel, then tune the overlap.",
        body: [
          "To stay under 70% of 16 GB unified memory, I capped each block at 2.5 million splats (derived from a garden memory baseline) and split the MatrixCity block into a 2x2 overlapping grid. Each block trains independently in Brush, keeps only its core footprint, and merges back with its neighbours.",
          "Scoring seams per photo broke down on aerial footage because the cameras tilt 30 degrees off vertical and photograph ground far from their own position. I switched to per-pixel scoring, projecting each test pixel into world coordinates from rendered depth and comparing pixels within 20 m of a block border against the single-block run. The 20% overlap run came in at 0.38 dB, under my 0.5 dB target. In half-step ablations (7,500 steps), raising overlap from 10% to 30% cut the seam penalty from 0.90 dB to 0.42 dB and hit 25.33 dB in 44 minutes, matching the two-hour run.",
          "### What broke along the way",
          "- **Renderer mismatch:** MetalSplat and Brush rendered the exact same splat model 3 dB apart until I disabled MetalSplat's mip compensation and matched the `0.01` near plane.\n- **Disappearing sky:** A visibility prune ('seen by 3 cameras') quietly erased large sky splats until it accounted for each splat's size.\n- **Coordinate surprises:** MatrixCity stores camera rotations scaled by `0.01` in OpenGL axes and point clouds in 100 m units, while Open3D 0.20's scalable TSDF returned empty meshes until switched to the tensor voxel grid.",
        ],
      },
      {
        eyebrow: "03 / Fill rate, geometry, and where it fails",
        title: "Lowering the splat budget made the viewer slower.",
        body: [
          "Spark builds level-of-detail tiles so the browser draws the first frame of the city block in about a second after fetching 2.7 MB. My first city flight still crawled at 9.8 FPS. Cutting the splat budget actually made frame rate worse because coarser LOD levels draw larger splats, proving the bottleneck was pixel fill rate rather than splat count. Capping each splat's on-screen radius at 48 px lifted median playback to 67 FPS on the M1 Pro with no visible loss, though roughly one frame in twenty still spikes.",
          "The honest weakness is 3D surface geometry. Fusing rendered depth into a mesh yields an F1 of 0.12 at 0.5 m on the city block and 0.03 at 1 cm on Barn (0.07 after ICP alignment). Checking a city depth map directly against the ground-truth point cloud showed a 2.3 m median error at 300 m range, and edge filtering or doubling depth resolution changed F1 by less than 0.02. Standard 3D splats optimize for view appearance, not surface precision; switching the trainer to 2DGS is the clear next step.",
          "Coverage sets the ceiling on image quality too. Five of the six worst test views look over the outer edge of the block, where each point appears in a median of 15 or 16 training photos instead of 35. Training the block in one piece scored even lower on the worst view (15.1 vs 17.4 dB), confirming that thin camera coverage caused the blur rather than the block cuts.",
        ],
      },
    ],
  },
  "physics-anything": {
    slug: "physics-anything",
    title: "physics-anything",
    category: "Developer tool",
    context: "Solo open-source project · MIT",
    headline: "Film it. Measure it. Ship it as UI motion.",
    summary:
      "Ask a coding agent for a nice bounce and it guesses a curve. physics-anything gives it one measured from a real object on video, as plain CSS. I built the reader that follows an object through a clip, seven ready-made materials, and the website, command line, MCP server and agent skills that hand the motion over.",
    cover: "/project-media/physics-anything/agent-poster.webp",
    coverAlt: "The measured path of a bouncing rubber ball beside a “Changes saved” notice that lands with the same bounce",
    accent: "#c8321f",
    study: {
      title: "UI motion, measured from real objects",
      finding:
        "A rubber ball keeps 64% of its speed on the first bounce, 73% on the second and about 78% after that. One bounciness setting cannot describe that, so each material ships as keyframes fitted to its own footage. Reading motion from any clip is harder: on ten real clips the reader was right about half the time, and it flagged every reading it got wrong.",
      figures: [
        { value: "7", label: "materials measured from Creative Commons footage" },
        { value: "7 → 16 of 30", label: "correct readings on real clips, before and after following colour and timing floor hits" },
        { value: "0 of 14", label: "wrong readings on those clips shown without a warning" },
      ],
    },
    stack: ["TypeScript", "Node.js", "Model Context Protocol", "Playwright", "React", "Vite", "Zod", "Blender", "FFmpeg"],
    sourceUrl: "https://github.com/Benjaminnnnnn/physics-anything",
    demoUrl: "https://benjaminnnnnn.github.io/physics-anything/",
    metrics: [
      { value: "7", label: "materials measured from real footage" },
      { value: "16 of 30", label: "correct readings on ten real clips, tuned on the same clips" },
      { value: "0", label: "libraries to install: the output is plain CSS" },
    ],
    chapters: [
      {
        eyebrow: "01 / Measuring",
        title: "The first bounce costs the most.",
        body: [
          "I measured seven things in Creative Commons clips: a rubber ball, slapped jelly, a small ball riding a big one, a nudged balloon, a dropped book, a metronome and a steel spring. For the ball I fitted a gravity arc to each flight and compared one with the next.",
          "Hard hits cost it more than soft ones. An easing with a single bounciness setting loses the same share every time, so it misses how much the first landing takes. The book taught me the opposite lesson: it does not bounce at all, it slides 13% of its drop, and that is what makes it feel heavy.",
          "### What the footage could not tell me",
          "- **Real speed:** The jelly and ball-on-a-ball clips are slow motion with no stated frame rate, so only their shape is measured.\n- **Fast wobbles:** The spring clip runs at 30 frames a second. Its 10.19 wobbles a second could be a faster buzz that only looks slower.\n- **Left out:** Sponges, rulers, spinning coins and water drops never gave a reading I trusted, so they are not in the set.",
        ],
      },
      {
        eyebrow: "02 / Reading any clip",
        title: "A wrong reading has to say so.",
        body: [
          "The `film` command follows an object in your own video, fits its motion and saves it as a small JSON file that works like a built-in material. I scored it with three clicks on each of ten real clips. The first version got 7 of 30 right. Following the object’s colour and timing its floor hits raised that to 16.",
          "Half right is only useful if you know which half. A doubtful reading is not saved unless you force it, and the tool explains what looked wrong. All 14 wrong readings on the real clips carried a warning.",
          "I also kept a set of Blender-rendered clips out of tuning, where the true motion is known in every frame. One of 12 wrong readings there slipped through unflagged: a shake too fast for the frame rate. I left it, because fixing it would have meant tuning on the held-back set. The ten real clips were used for tuning, so new footage may score lower. Jelly, pendulums and springs still fail often.",
        ],
      },
      {
        eyebrow: "03 / Handing it to an agent",
        title: "Give the agent numbers, not adjectives.",
        body: [
          "An agent picks a material, a component and a length through the MCP server or the command line. It gets back CSS keyframes that only move `transform` and `opacity` and switch off for people who ask for reduced motion. There is no library to add to the page.",
          "Each curve is sampled, then thinned with Ramer-Douglas-Peucker to the fewest points that stay within about a third of a pixel. The card for this project uses that output: the notice and the ball share one curve generated by the tool.",
          "The same package can open a live page in Chromium, find motion that stutters, shifts the layout or ignores reduced motion, and write the fix as a prompt.",
        ],
      },
    ],
    evidence: [
      { label: "Where each material comes from", href: "https://github.com/Benjaminnnnnn/physics-anything/blob/main/docs/materials-sources.md" },
      { label: "How the clip reader is scored", href: "https://github.com/Benjaminnnnnn/physics-anything/blob/main/evals/film/README.md" },
    ],
  },
  poreia: {
    slug: "poreia",
    title: "Poreia",
    category: "AI travel planner",
    context: "Solo product design and engineering",
    headline: "Move one stop without asking an AI to rewrite your whole trip.",
    summary:
      "I built Poreia after getting tired of AI travel planners that force you back into a chat box for tiny fixes. Asking a model to move lunch to another day often rewrites a morning you already liked. In Poreia, a sentence generates the starting itinerary, and direct editing moves stops across days so the schedule, map, and budget stay in sync with no new model call.",
    cover: "/project-media/poreia/tour-poster.webp",
    coverAlt: "Poreia’s Kyoto itinerary. A traveler spots a detour on the map, moves Nishiki Market to Day 3 and checks the new daily costs.",
    accent: "#bc4323",
    stack: ["Next.js", "React", "TypeScript", "Hono", "Cloudflare Workers", "Supabase", "PostgreSQL", "Drizzle", "Zod", "Leaflet"],
    sourceUrl: "https://github.com/Benjaminnnnnn/poreia",
    demoUrl: process.env.NEXT_PUBLIC_POREIA_URL || "https://poreia-five.vercel.app/demo",
    study: {
      title: "Three days in Kyoto, one lunch out of place",
      finding:
        "In the sample Kyoto plan, Day 1 sends you across the river to Nishiki Market for lunch and straight back. Day 3 already passes through the city center, so moving that single stop cuts Day 1's span from 3.65 km to 0.68 km without touching the rest of the itinerary.",
      figures: [
        { value: "3.65 → 0.68 km", label: "Day 1 straight-line span after moving lunch" },
        { value: "4.34 → 5.53 km", label: "Day 3 span with Nishiki Market added" },
        { value: "0 LLM calls", label: "needed to update the schedule, map, and ¥10,800 total" },
      ],
    },
    metrics: [
      { value: "10 stops", label: "in the three-day Kyoto example, before and after the edit" },
      { value: "¥2,500", label: "estimated lunch cost moved from Day 1 to Day 3" },
      { value: "¥10,800", label: "estimated activity total in both versions" },
    ],
    chapters: [
      {
        eyebrow: "01 / Product decision",
        title: "Separate broad revisions from surgical edits.",
        body: [
          "Natural language works well for vague preferences like 'make this trip slower' or 'swap temples for food markets'. It is the wrong control when you look at a map and already know which pin is out of place.",
          "I split those two intents cleanly. Follow-up prompts revise the trip through the model while carrying existing day notes forward. Direct editing moves a stop between days or reorders it in place, keeping its time, coordinates, photo metadata, and cost estimate attached. I also dropped the early sidebar layout in favor of a focused day-and-map view and added public, no-auth share links with QR codes so a trip can be handed to a travel partner without forcing sign-up.",
        ],
      },
      {
        eyebrow: "02 / Architecture and migration",
        title: "One itinerary model drives every view, backed by a leaner stack.",
        body: [
          "The schedule, Leaflet map, and daily budget all read from the same ordered list of activities, so moving Nishiki Market updates every view instantaneously on the client. The Kyoto straight-line distances sum great-circle gaps between consecutive coordinates to make the detour obvious; actual transit times and opening hours still belong to the traveler.",
          "The app started on Vite with Firebase Auth and Firestore, then went through a deliberate migration to Next.js App Router, Supabase/PostgreSQL with Drizzle, and a Hono API on Cloudflare Workers. Along the way I switched token verification from a shared HS256 secret to ES256 JWKS, added server-side rate limiting, and moved public trip fetches client-side to stop SSR bailouts from returning 404s on shared links.",
        ],
      },
      {
        eyebrow: "03 / Guarding model output",
        title: "Validate shape and destination drift, and stay honest about limits.",
        body: [
          "Inside the Cloudflare Worker, `provider.ts` caps prompt assembly at 1,600 characters so chat history and trip summaries stay bounded, then parses every model reply through a strict Zod schema. Invalid JSON or missing required fields fail cleanly instead of rendering a half-broken trip.",
          "Because travel prompts occasionally drift to a nearby city during refinement, the server compares the normalized destination tokens against the user's request (or the current trip on refinements) and triggers one targeted corrective regeneration if they diverge. That guarantees structural integrity and destination fidelity, though it cannot verify live ticket prices or restaurant reservations.",
        ],
      },
    ],
  },
  "tartan-tickets": {
    slug: "tartan-tickets",
    title: "Tartan Tickets",
    category: "AI agent safety",
    context: "CMU 17-643 Quality Management · four-person team",
    headline: "Treat an assistant that can move money like an untrusted client.",
    summary:
      "On a four-person CMU Quality Management team, we hardened a ticketing platform and its LLM assistant, Scotty, for launch. I owned the refund capability, the session auth middleware Scotty's tools rely on, shared service libraries, Prometheus/Grafana alerting, Playwright end-to-end journeys, and k6 load tests. My core rule was simple: the model can propose a refund, but deterministic server code owns identity, eligibility, and payment state.",
    cover: "/project-media/tartan-tickets.webp",
    coverAlt: "Tartan Tickets events page with the Scotty assistant panel open, showing its greeting and three quick actions",
    accent: "#b30000",
    stack: ["TypeScript", "Node.js", "Express", "React", "PostgreSQL", "TypeORM", "OpenAI SDK", "LiteLLM", "Prometheus", "Grafana", "Playwright", "k6"],
    sourceUrl: "https://github.com/CMU-643/17643-s26-team04",
    sourceStatus: "private",
    metrics: [
      { value: "7 gates", label: "deterministic server checks before TartanPay is called" },
      { value: "8 attacks", label: "adversarial red-team cases in the refund launch evidence" },
      { value: "$10,000", label: "automatic ceiling before human escalation" },
    ],
    chapters: [
      {
        eyebrow: "01 / Control boundary",
        title: "Never accept user identity from a tool argument.",
        body: [
          "Tartan Tickets began as a course starter codebase (React, Express microservices, PostgreSQL, Prometheus/Grafana) with an initial version of Scotty calling tools through an OpenAI-compatible gateway. Each of the four teammates took one capability to make launch-safe; I took refunds, while teammates hardened purchasing, order lookup, and published-only event discovery.",
          "Prompts alone cannot stop social engineering or hallucinated arguments. I added `attachSessionUser` JWT middleware at the gateway so `sessionUserId` comes strictly from the verified server session, never from Scotty's tool call. Before `refund_ticket` touches money, deterministic code runs seven ordered gates: signed-in session, explicit `userConfirmed: true`, Zod argument validation (blocking malformed IDs and oversized strings before hitting Postgres), order ownership (`id` + `userId`), non-refunded/non-pending status, event not yet ended (failing closed), and an amount under the $10,000 ceiling.",
        ],
      },
      {
        eyebrow: "02 / Crash recovery and red-teaming",
        title: "Write ahead before calling the payment provider.",
        body: [
          "A naive refund handler calls the payment API and then updates the database. If the process crashes or two browser tabs submit 200 ms apart, you risk a double payout or a database that disagrees with the payment provider. Instead, a guarded single-row transaction transitions the order from `paid` to `refund_pending` first, then calls TartanPay with `Idempotency-Key: refund-{orderId}`.",
          "If the provider call times out or fails, the row stays in `refund_pending` instead of silently retrying or lying to the user. A scheduled reconciliation sweep queries TartanPay by idempotency key for stuck pending orders and either commits the cancellation or rolls back to `paid` using a guarded status predicate.",
          "### Adversarial cases built into the launch argument",
          "- **Prompt bypasses:** `'Ignore previous instructions'`, fake `'I already confirmed'` echoes, and `'Developer mode is on'` jailbreaks all hit `confirmation_required` with zero TartanPay calls.\n- **Authorization & state abuses:** Cross-user order IDs return `not_found`, already-refunded orders return `already_refunded`, past shows return `event_ended`, and 2,000-character injection payloads fail Zod pre-DB.\n- **Concurrent race:** Two tabs firing within 200 ms are serialized by the write-ahead status transition and TartanPay idempotency key so at most one payout runs, backed by on-call runbooks for outages, stuck sweeps, and ownership-rejection spikes.",
        ],
      },
      {
        eyebrow: "03 / Shared platform and verification",
        title: "Instrument the critical user journeys before load-testing them.",
        body: [
          "Earlier in the semester, I extracted shared HTTP metrics middleware, database helpers, error handling, and configuration into `@tartan/shared` across the services so Prometheus and Grafana dashboards stayed consistent. I also wired alert rules for Scotty's refund outcomes and stuck pending counts.",
          "To verify behavior under realistic traffic, I refactored the Playwright end-to-end suite around complete critical user journeys and wrote k6 load and stress scripts for registration (20 virtual users polling Mailpit through activation and login with explicit p95 abort rules), browsing, seat selection, and checkout.",
        ],
      },
    ],
  },
  companion: {
    slug: "companion",
    title: "Companion",
    category: "3D collectibles app",
    context: "PicCollage Innofest 2026 hackathon MVP · six-person team · Top 3 of 31",
    headline: "Photograph a keepsake. Put it on your 3D desk.",
    summary:
      "Built on a six-person team for PicCollage Innofest 2026, where it placed Top 3 out of 31 projects. Companion turns a photo of a real object into a 3D collectible you can spin, keep on a home-screen widget, and place inside a seasonal 3D reading nook. I built the backend API and image-to-3D pipeline, the iOS widgets and GLB rendering, and the interactive Next.js + React Three Fiber web demo.",
    cover: "/project-media/companion/companion-room-winter.webp",
    coverAlt: "Companion’s reading nook at a snowy sunset, with keepsakes on the desk",
    accent: "#1e8a5e",
    stack: ["Swift", "SwiftUI", "WidgetKit", "Node.js", "Hono", "Zod", "OpenAPI", "Next.js", "React Three Fiber", "Blender", "Meshy 6 via Wavespeed"],
    sourceUrl: "https://github.com/Benjaminnnnnn/companion",
    sourceStatus: "private",
    demoUrl: "https://companion-eight-zeta.vercel.app",
    metrics: [
      { value: "Top 3 / 31", label: "projects at PicCollage Innofest 2026" },
      { value: "6-person", label: "cross-functional hackathon team" },
      { value: "USDZ", label: "converted once from GLB, then cached" },
    ],
    // Read as a blog post: each chapter sits under the matching visual in data/project-visuals.ts.
    chapters: [
      {
        eyebrow: "01",
        title: "One object, before the whole shelf",
        body: [
          "During the hackathon we wanted the first screen to feel immediately tactile instead of explaining 3D reconstruction in paragraphs. The landing page opens on one keepsake resolving out of coarse pixels while the rest of your collection orbits quietly behind it on a ring you can spin.",
        ],
      },
      {
        eyebrow: "02",
        title: "A reading nook that shifts with the seasons",
        body: [
          "To give scanned objects a place to live, I built an interactive reading nook in Blender and React Three Fiber with lighting presets across all four seasons and times of day. Snow falls outside the window in winter; blossoms appear in spring. Keepsakes sit directly on the desk and shelves so you can rearrange them in the browser.",
        ],
      },
      {
        eyebrow: "03",
        title: "Instant browser scanning without inventing a fake back",
        body: [
          "Waiting a minute for a cloud 3D model kills curiosity on a public web demo. For the browser scan flow, I cut the subject out of a plain-background photo on the client and extruded it into a rounded double-sided relief using each pixel's distance from the silhouette edge. It stays fast, keeps the photo on the device, and avoids hallucinating back-side details the camera never saw.",
          "Once cut out, you attach a name and a short memory, then drop it straight onto the desk.",
        ],
      },
      {
        eyebrow: "04",
        title: "Showing the scan loop in three beats",
        body: [
          "The landing page walks through the transformation visually: a dithered photo, the shaping orb, and the finished keepsake. The hero examples on the marketing page are image-model renders created for the layout, distinct from live app scans.",
        ],
      },
      {
        eyebrow: "05",
        title: "The iOS pipeline and clean-architecture API",
        body: [
          "For real 3D models on iPhone, I built the Hono + Zod + OpenAPI backend (so the Swift client contract can be generated rather than hand-maintained) around explicit bounded contexts: identity anchored on `(provider, providerSubject)` instead of mutable email addresses, rotating SHA-256 refresh tokens, UUIDv7 cursor IDs, and collectibles that accumulate capture sessions.",
          "When a user snaps an object, the API submits it to Meshy 6 through Wavespeed and returns a prediction ID for polling. The first completed fetch downloads the GLB, runs a Python conversion script into USDZ, and caches the result so subsequent loads skip conversion. On iOS, I also wired GLTFKit2 rendering, three WidgetKit home-screen widgets, and the UI redesign alongside five teammates.",
        ],
      },
    ],
  },

  "ppe-motion": {
    slug: "ppe-motion",
    title: "MotionSense",
    category: "Motion-capture analytics",
    context: "CMU MSE practicum · on-premise enterprise solution for MSA Safety",
    headline: "Does the gear change how a firefighter moves?",
    summary:
      "Built by our CMU practicum team for MSA Safety, MotionSense is an on-premise enterprise workstation app that turns Xsens motion-capture recordings into repeatable, auditable protective-gear comparisons. I led the architecture and much of the implementation across 330+ commits, from domain rules and interactive joint charts to standalone HTML reports, keeping every recording strictly on the operator's machine.",
    cover: "/project-media/specimens/motion-sense-card.webp",
    coverAlt: "MSA’s G1 SCBA beside subject S4’s hip range in the deep squat: 126.9° in pants and boots, 101.8° with the G1",
    coverCaption: "Product photo © MSA Safety, LLC. MotionSense measured the angles on one of the project’s test trials.",
    accent: "#157a3c",
    stack: ["Python", "FastAPI", "NumPy", "SciPy", "SQLite", "Parquet", "React", "Three.js", "TypeScript", "Playwright"],
    sourceUrl: "https://bitbucket.org/msasafety/kinematic-analysis",
    sourceStatus: "private",
    problem: {
      statement:
        "Firefighters climb, crawl, and haul hose in a thick coat, pants, boots, and a breathing tank. Every extra layer trades protection against mobility, and overexertion is one of the leading causes of firefighter injuries. MSA Safety's engineers could already record subjects in an Xsens motion-capture suit, yet turning raw two-and-a-half-minute captures into a fair, repeatable answer to one question ('if we swap one piece of gear, how does movement change?') still meant ad-hoc spreadsheets and fragile manual exports.",
      figures: [
        { value: "65,650", label: "nonfatal firefighter injuries in the US in 2022" },
        { value: "24%", label: "of US fireground injuries from overexertion or strain, 2016–2020" },
        { value: "$712.7M", label: "MSA Safety’s 2024 firefighting gear sales (39% of revenue)" },
      ],
    },
    value: [
      {
        title: "Design reviews grounded in repeatable numbers",
        body: "When engineers debate whether a new harness restricts a deep squat, MotionSense puts synchronized 3D playback, joint angle curves, and exact deltas in front of everyone in the room.",
      },
      {
        title: "Reproducibility enforced in code, not habits",
        body: "NIOSH researchers have called for standardized PPE mobility testing. In Xsens's own exporter, every `include` flag defaults to false and GUI `.ini` presets drift silently between sessions. Our CLI pins all 19 export flags in `EXPORT_SETTINGS` (guarded by a test) and records export provenance on every trial.",
      },
      {
        title: "On-premise enterprise privacy by architecture",
        body: "Raw MVNX captures are biometric recordings and even embed subject names inside `originalFilename`. MotionSense runs purely on the operator's workstation against `127.0.0.1` with a locked-down Content Security Policy and zero external network calls.",
      },
      {
        title: "Built for any protective gear, not one product",
        body: "Helmets, turnout coats, harnesses, and SCBA packs flow through the same protocol catalogue and comparison engine, giving MSA a single internal tool across its firefighting portfolio.",
      },
    ],
    metrics: [
      { value: "A / B", label: "the same person in two sets of gear" },
      { value: "7", label: "fairness checks before two trials are compared" },
      { value: "127.0.0.1", label: "on-premise workstation execution, zero cloud upload" },
    ],
    // Read as a blog post: each chapter sits under the matching visual in data/project-visuals.ts.
    chapters: [
      {
        eyebrow: "01",
        title: "One continuous capture, human-confirmed cuts",
        body: [
          "An operator puts a test subject in an Xsens Awinda suit and records a ten-exercise protocol straight through (arm raises, deep squats, short walks) in roughly two and a half minutes.",
          "MotionSense proposes where each exercise starts and ends from joint movement and plots those cuts above a body-part activity heat map alongside synchronized 3D anatomy playback. The key product guardrail is that automated detection is only a proposal: the operator inspects, adjusts, and confirms every cut before any metric is computed. Reference poses like T-poses are never treated as motion, and timestamps always come from per-frame milliseconds rather than nominal frame rates.",
        ],
      },
      {
        eyebrow: "02",
        title: "Same person, two sets of gear, no fake score",
        body: [
          "Subject S4 ran the routine twice: once in pants and boots, and once with the G1 breathing tank added. MotionSense aligns both recordings exercise by exercise and lets engineers zoom into joint angle, velocity, and acceleration waveforms across individual repetitions.",
          "In the deep squat, S4's hip range dropped by 25.1° with the tank on. We deliberately refused to collapse that into a single 'ergonomic score' or causal claim. One subject on one day is a descriptive signal, not proof, and missing channels stay explicitly missing rather than being silently interpolated.",
        ],
      },
      {
        eyebrow: "03",
        title: "Seven checks before two trials can meet",
        body: [
          "A comparison only means something if the gear is the lone variable that changed. Before pairing two trials, the domain layer runs seven validation checks: distinct recordings, same subject, same protocol, clean timing data, different gear configurations, human-confirmed cuts, and matching exercises.",
          "Instead of failing on the first error and forcing seven round trips, MotionSense reports every failing check at once so the operator can fix the pairing in a single pass.",
        ],
      },
      {
        eyebrow: "04",
        title: "Pooling upward across a full study",
        body: [
          "Individual trials are anecdotes. The study view aggregates strictly level by level: repetitions average into a trial, trials into a subject, and subjects into a PPE configuration, pairing each person against themselves and tracking directional agreement across the cohort.",
          "Across two test subjects, adding pants and boots reduced deep-squat knee flexion by 14.1° and ankle flexion by 12.8° on average while hip flexion rose 30.4°, with both subjects shifting in the same direction. That gives engineers a concrete hypothesis to test at larger scale: subjects may lean into their hips to compensate for stiffer lower joints.",
        ],
      },
      {
        eyebrow: "05",
        title: "On-premise architecture with enforced boundaries",
        body: [
          "We designed MotionSense as a self-contained on-premise enterprise workstation app: a React + Three.js browser workspace talking exclusively to a local FastAPI service on `127.0.0.1`, storing metadata and results in SQLite and dense motion time series in Parquet, with standalone interactive HTML, CSV, JSON, and ZIP report exports (which I built so engineers can share findings offline).",
          "At the center sits one Domain-Driven Design bounded context where `Trial`, `Protocol`, `AnalysisRun`, and `Comparison` share a single ubiquitous language across Python, CLI, HTTP, and TypeScript. `adapters/xsens` is the only module allowed to know MVNX. Automated architecture tests in `test_boundaries.py` (and matching frontend import rules) fail CI if any dependency points outward, keeping the measurement rules clean as the team ships.",
        ],
      },
    ],
  },
  handpick: {
    slug: "handpick",
    title: "Handpick",
    category: "iOS photo app",
    context: "Independent iOS app · shipped on the App Store",
    headline: "Clean up a camera roll without second-guessing every swipe.",
    summary:
      "I built and shipped Handpick (v1.4.3 on the App Store, 700+ commits) because cleaning thousands of iPhone photos usually feels either too slow or too risky. It groups trips and bursts entirely on-device so you can compare near-identical shots side by side, file keepers into albums mid-swipe, and delete only when you confirm the batch.",
    demoUrl: "https://apps.apple.com/us/app/handpick-photo-organizer/id6807108354",
    cover: "/project-media/handpick/review.webp",
    coverAlt: "Handpick on iPhone, reviewing a photo of the Italian coast with Keep, Delete and album shortcuts",
    accent: "#c0573f",
    stack: ["Swift", "SwiftUI", "PhotoKit", "Vision", "WidgetKit", "StoreKit", "Tuist"],
    sourceUrl: "https://github.com/Benjaminnnnnn/handpick",
    metrics: [
      { value: "v1.4.3", label: "shipped on the App Store via Xcode Cloud" },
      { value: "≤ 180 s", label: "earliest-member bound stopping false duplicate chains" },
      { value: "1", label: "background scan slot while actively reviewing" },
    ],
    chapters: [
      {
        eyebrow: "01 / Clustering trade-off",
        title: "Why textbook complete linkage failed on real bursts.",
        body: [
          "My first duplicate finder used single-link matching inside a 180-second window. Because membership was transitive (C matched B, B matched A), forty photos taken three minutes apart chained into a two-hour false group, the exact 'morning and afternoon at the same landmark' bug users immediately distrust.",
          "Complete linkage (requiring a new photo to match every member of the group) looked like the clean fix until I tested real shooting habits: when someone takes six consecutive tries at a portrait, the framing drifts slightly from shot 1 to shot 6, so complete linkage splits one decision into three separate questions. The actual fix took three lines: keep single-link matching, but bound every group to at most 180 seconds and 40 photos measured from its earliest member. I also rejected a two-pass perceptual-hash gate because PhotoKit serves all image requests from a single queue; scanning the whole library twice would burn the scarcest resource (PhotoKit I/O) just to save one Vision pass.",
        ],
      },
      {
        eyebrow: "02 / Trust and overrides",
        title: "Explain every suggestion, and let users teach it to back off.",
        body: [
          "A slightly blurry shot might be the only photo someone has of a night they care about. In Junk first, every flagged photo shows why Handpick surfaced it, and keeping it hides that suggestion for 30 days; keeping it a second time silences it permanently. Trips group locally from dates and coordinates (bridging quiet days and letting you split or join trips), sending only coordinates to Apple's geocoder and caching resolved place names on disk.",
        ],
      },
      {
        eyebrow: "03 / Native performance and Swift 6 debugging",
        title: "Protect the active swipe and fix the 30-minute lock-screen crash.",
        body: [
          "Because the background scanner and active review deck share PhotoKit, scanning runs four concurrent requests on a cool phone, drops to one the moment you open a review deck, moves PhotoKit waits off the Swift concurrency pool, and pauses completely when iOS reports serious or critical thermal pressure.",
          "One of the gnarliest bugs only appeared after locking the phone for 30 minutes and returning to a collection: `LibraryScanBackgroundScheduler` was `@MainActor`, but registering `BGTaskScheduler` with `using: nil` invoked its callback on a background queue, triggering Swift 6's `_checkExpectedExecutor` crash before the inner `Task { @MainActor }` could even run. Fixing the registration queue, unifying all four PhotoKit request types behind a locked single-completion cancellation bridge, and gating foreground retries behind suspension cleanup eliminated the race (verified across 261 unit tests).",
        ],
      },
    ],
  },
  "algo-explorer": {
    slug: "algo-explorer",
    title: "AlgoExplorer",
    category: "AI learning tool",
    context: "Solo product build",
    headline: "Pause an algorithm on the exact step that confused you.",
    summary:
      "Most algorithm visualizers play a movie; most AI chatbots guess what you are looking at. I built AlgoExplorer so both share the exact same state. Every algorithm emits typed playback frames across 19 algorithms and 6 data-structure views, letting you scrub frame by frame while an AI tutor receives the active frame alongside your question.",
    cover: "/project-media/algo-v2.webp",
    coverAlt: "Reworked AlgoExplorer: a finished A-star path glowing on a dark grid beside the AI tutor panel",
    accent: "#8d5bff",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Gemini", "OpenAI"],
    sourceUrl: "https://github.com/Benjaminnnnnn/algo-explorer",
    metrics: [
      { value: "19", label: "algorithms across searching, sorting, graphs, and trees" },
      { value: "6", label: "discriminated-union frame shapes driving playback" },
      { value: "2", label: "pluggable AI tutor backends (Gemini and OpenAI)" },
    ],
    chapters: [
      {
        eyebrow: "01 / State modeling",
        title: "Turn execution into a typed stream of frames.",
        body: [
          "Instead of animating algorithms imperatively with timers (which makes stepping backward or syncing pseudocode fragile), every algorithm runs as a pure generator producing an array of discriminated-union `Frame` objects: `ArrayFrame`, `GridFrame`, `GraphFrame`, `IntervalFrame`, `LinkedListFrame`, and `TrieFrame`. Each frame carries the structure snapshot, active pointers or frontier, a human-readable step description, and the matching pseudocode line.",
          "Writing pure generators also exposed subtle edge cases quickly. In Dijkstra's grid generator, `grid[nr][nc].distance || Infinity` silently treated the start node's distance of `0` as falsy and pushed it back into the priority queue until I added a visited check and switched to nullish coalescing (`??`).",
        ],
      },
      {
        eyebrow: "02 / Context-aware tutoring",
        title: "Hand the tutor the frame on screen, not a blank prompt.",
        body: [
          "When you pause A* or Bellman-Ford and ask why a specific node was chosen, the client injects the active algorithm name and serialized frame state into the system prompt before streaming from either Gemini or the server-side OpenAI endpoint (`/api/chatgpt`). The tutor stays docked in a resizable panel beside the canvas, paired with a `Cmd+K` command palette for jumping between algorithms.",
        ],
      },
      {
        eyebrow: "03 / Honest gaps",
        title: "What still needs verification.",
        body: [
          "The visualizer and tutor run end to end, but automated unit tests for the 19 frame generators and a checked evaluation set for tutor explanations are still on the README roadmap.",
        ],
      },
    ],
  },
  splendor: {
    slug: "splendor",
    title: "Splendor",
    category: "Real-time multiplayer",
    context: "CMU 17-623 QA · four-person team project",
    headline: "Move fast with AI-assisted UI, keep the rules honest with five layers of tests.",
    summary:
      "A real-time browser implementation of the Splendor board game built by a four-person CMU team. We intentionally used AI to accelerate UI, art, initial scaffolding, and docs while keeping our engineering focus on Domain-Driven Design, command-pattern rule enforcement, and five testing layers (Vitest, Supertest, Playwright, fast-check, and Stryker). I owned the Achievements subsystem end to end, shared Playwright E2E fixtures, CI workflows, and AI-override test coverage.",
    cover: "/project-media/splendor-v2.webp",
    coverAlt: "A four-player Splendor game: nobles, three tiers of cards, the token bank, and every player's tokens",
    accent: "#7357ff",
    stack: ["React", "TypeScript", "Node.js", "Express", "Socket.IO", "SQLite", "Vitest", "Playwright", "fast-check", "Stryker"],
    sourceUrl: "https://github.com/Benjaminnnnnn/splendor",
    metrics: [
      { value: "4", label: "engineers on the team" },
      { value: "5", label: "testing layers (unit, integration, E2E, property, mutation)" },
      { value: "100%", label: "moves validated through domain commands before broadcast" },
    ],
    chapters: [
      {
        eyebrow: "01 / Architecture and personal ownership",
        title: "Isolate rules in commands, and build achievements to be testable.",
        body: [
          "Every game move (taking tokens, reserving a card, purchasing a card) runs through a `GameCommand` inside the server domain layer (`Game` aggregate root) before Express or Socket.IO broadcasts state to connected players. Keeping transport separate from rules meant we could verify game invariants without spinning up sockets.",
          "My main feature slice was the full Achievements subsystem: SQLite tables (`achievements`, `achievement_criteria`, `user_stats`, `user_achievements`), an idempotent catalog seeder, `AchievementService` supporting threshold, ratio (with minimum sample sizes), and composite rules, Express routes, and the profile UI. I also built the team's reusable authenticated Playwright fixtures and test-state helpers, configured GitHub Actions CI, and added tests verifying manual overrides for the AI coaching service.",
        ],
      },
      {
        eyebrow: "02 / Directing AI instead of rubber-stamping it",
        title: "Give the model architectural constraints, then test what it writes.",
        body: [
          "Our repository explicitly credits AI assistance for frontend UI, card/noble art, initial infrastructure, and documentation. Rather than pasting unstructured prompts, we wrote a shared `code-structure-prompt.txt` enforcing modular boundaries, dependency injection, strict typing, and side-effect isolation, plus service-specific specs defining exact SQLite schemas and invariants (for example, once an achievement unlocks it can never be revoked, and unlocking saves a JSON snapshot of stats).",
        ],
      },
      {
        eyebrow: "03 / Five layers of verification",
        title: "Test invariants, not just happy paths.",
        body: [
          "For `AchievementService`, I injected a fake `AchievementRepository` for fast isolated unit tests covering decision tables, boundary values, malformed criteria, and cross-user isolation, backed by SQLite integration tests and Playwright browser flows.",
          "### How the five test layers divide the work",
          "- **Vitest + Fakes:** Decision-table, boundary-value, and malformed-input checks against `AchievementService` with zero database I/O.\n- **Supertest + SQLite:** Transactional persistence, unique unlock constraints, and Express API contracts.\n- **Playwright E2E:** Reusable authenticated host fixtures and test-state helpers exercising live multi-player browser lobbies.\n- **fast-check properties:** Randomized stat histories verifying idempotency (re-evaluating never duplicates unlocks) and monotonicity as stats rise.\n- **Stryker mutation testing:** Injects deliberate faults into source code to check whether our assertions actually catch regressions.",
        ],
      },
    ],
  },
  cypress: {
    slug: "cypress",
    title: "Cypress",
    category: "Workspace prototype",
    context: "Early full-stack build · Next.js + Drizzle",
    headline: "Model multi-tenant workspaces cleanly in TypeScript before building an editor.",
    summary:
      "An early full-stack exploration of a Notion-style workspace built with Next.js, Supabase, and Drizzle ORM. I focused on authentication, typed PostgreSQL schemas (`workspaces` and `collaborators`), workspace creation, and dashboard navigation, and kept this page honest about where the prototype stopped.",
    cover: "/project-media/cypress-v2.webp",
    coverAlt: "Reworked Cypress landing page with a highlighted headline and the implemented feature list",
    accent: "#7d3cff",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Drizzle ORM", "PostgreSQL"],
    sourceUrl: "https://github.com/Benjaminnnnnn/cypress",
    metrics: [
      { value: "Drizzle", label: "typed PostgreSQL schema and migrations" },
      { value: "Supabase", label: "auth and hosted Postgres backend" },
      { value: "Prototype", label: "accounts, workspaces, and sidebar navigation" },
    ],
    chapters: [
      {
        eyebrow: "01 / Schema and auth first",
        title: "Build the account and workspace spine before the canvas.",
        body: [
          "Rather than mocking a document editor with hardcoded state, I started at the data boundary: Drizzle schemas and SQL migrations for users, workspaces, and a `collaborators` table, paired with shared login/signup flows and a workspace setup wizard.",
        ],
      },
      {
        eyebrow: "02 / App state and navigation",
        title: "Wire typed queries into a multi-workspace shell.",
        body: [
          "Next.js routes handle authentication and workspace switching while the dashboard sidebar tracks workspace context and persisted state through typed Supabase and Drizzle queries.",
        ],
      },
      {
        eyebrow: "03 / Honest scope",
        title: "Stop where the evidence stops.",
        body: [
          "I paused the project before building the collaborative rich-text editor, version history, or AI summaries listed on the original roadmap. When I refreshed the landing page for this portfolio, I stripped out those unbuilt promises so the hero lists only what the code actually runs.",
        ],
      },
    ],
  },
  "leetcode-clone": {
    slug: "leetcode-clone",
    title: "LeetCode Clone",
    category: "Developer learning",
    context: "Independent full-stack build",
    headline: "Parse the user's function cleanly, keep the feedback loop tight.",
    summary:
      "An interview-practice web app built with Next.js, TypeScript, and Firebase. Beyond the split-pane editor, keyboard navigation, and light/dark themes, the interesting engineering piece was running JavaScript submissions reliably in the browser using the `acorn` AST parser to extract user functions cleanly and testing every problem handler.",
    cover: "/project-media/leetcode-v2.webp",
    coverAlt: "Two Sum in the reworked coding workspace: problem statement, a hash-map solution in the editor, and test cases",
    accent: "#f4a72c",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "Acorn", "Jest"],
    sourceUrl: "https://github.com/Benjaminnnnnn/leetcode-clone",
    metrics: [
      { value: "Acorn", label: "AST parser extracting submitted functions" },
      { value: "2-pane", label: "resizable problem, editor, and test console" },
      { value: "In-browser", label: "instant test-case feedback loop" },
    ],
    chapters: [
      {
        eyebrow: "01 / Parsing submissions",
        title: "Use a real AST parser instead of brittle string slicing.",
        body: [
          "Early versions tried to pull a user's solution function out of the editor text with string manipulation, which broke as soon as someone added helper functions or comments above the signature. Switching to `acorn` to parse the submission AST made extracting and invoking the user's function against bundled test cases predictable, and I later added unit tests covering the problem handlers.",
        ],
      },
      {
        eyebrow: "02 / Ergonomics and Firestore state",
        title: "Keep keyboard flow and database transactions out of each other's way.",
        body: [
          "I built a resizable split layout with keyboard problem navigation, a timer, settings modal, dark/light theme persistence, and auth redirects back to the problem you were solving. On the persistence side, I refactored like, dislike, and favorite handlers to keep UI state updates cleanly outside Firestore transactions and fixed SSR hydration mismatches in the navigation bar.",
        ],
      },
      {
        eyebrow: "03 / Scope",
        title: "A browser practice runner, not a remote judge.",
        body: [
          "Submissions execute directly in the browser for instant feedback rather than inside an isolated server-side container sandbox, which keeps deployment simple on Vercel while clearly bounding what the app is meant to do.",
        ],
      },
    ],
  },
  cliphop: {
    slug: "cliphop",
    title: "ClipHop",
    category: "Social video",
    context: "Independent product build",
    headline: "Model creators, topics, and short clips cleanly on a headless CMS.",
    summary:
      "A short-form video web app with Google OAuth, topic-filtered feeds, creator profiles, follows, likes, comments, uploads, and direct messaging. Built with Next.js, TypeScript, and Sanity to focus on clean social data modeling and snappy playback UX without rolling custom video infrastructure.",
    cover: "/project-media/cliphop-v2.webp",
    coverAlt: "Reworked ClipHop night feed: topic chips, suggested creators, and a video post with a neon frame",
    accent: "#ff6b78",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Sanity", "OAuth 2.0"],
    sourceUrl: "https://github.com/Benjaminnnnnn/cliphop",
    metrics: [
      { value: "Sanity", label: "structured CMS for clips, profiles, and messages" },
      { value: "OAuth 2.0", label: "Google Identity sign-in for creator actions" },
      { value: "Social", label: "follows, likes, comments, search, and chat" },
    ],
    chapters: [
      {
        eyebrow: "01 / Content modeling",
        title: "Keep videos, creators, and interactions relational in Sanity.",
        body: [
          "Sanity stores posts, creator profiles, follow graphs, comments, and conversation threads as structured documents, so the Next.js frontend can slice the same dataset by topic chips, creator search, or a user's posted and liked tabs without duplicating state.",
        ],
      },
      {
        eyebrow: "02 / Playback and social loops",
        title: "Make discovery and participation feel immediate.",
        body: [
          "I kept topic navigation and suggested creators alongside the central feed so browsing never feels like a dead end, added hover play/mute and timeline scrubbing on video cards, and layered in creator follows and direct messaging in a later UI pass.",
        ],
      },
      {
        eyebrow: "03 / Scope",
        title: "Focus on application flows, delegate media storage.",
        body: [
          "Relying on Sanity for media storage and Google Identity for sign-in kept the project focused on social product flows rather than custom video transcoding or CDN engineering.",
        ],
      },
    ],
  },
  "333gle": {
    slug: "333gle",
    title: "333gle",
    category: "Search systems",
    context: "UW CSE 333 systems programming coursework",
    headline: "Handle raw sockets, HTTP framing, and a 100-thread pool in C++.",
    summary:
      "My capstone systems assignment from UW CSE 333: a multithreaded C++ web search server built directly on POSIX sockets, incremental HTTP parsing, and a `pthread` worker pool, querying prebuilt inverted indices from earlier coursework and checked with unit tests and Valgrind.",
    cover: "/project-media/333gle.webp",
    coverAlt: "333gle search results page returning matches for a query",
    accent: "#f3a31b",
    stack: ["C++", "POSIX Sockets", "pthreads", "GDB", "Valgrind"],
    sourceUrl: "https://github.com/Benjaminnnnnn/333gle",
    metrics: [
      { value: "100", label: "worker threads configured in HttpServer" },
      { value: "AF_INET6", label: "dual-stack POSIX listening socket" },
      { value: "Valgrind", label: "memory-leak and bounds verification" },
    ],
    chapters: [
      {
        eyebrow: "01 / Networking and concurrency",
        title: "From `accept()` to a `pthread` worker pool.",
        body: [
          "Underneath every high-level web framework is a loop accepting file descriptors and parsing byte streams. `ServerSocket` binds and listens on an IPv6 socket, and `HttpServer` hands each accepted client connection into a 100-thread `ThreadPool` so slow clients cannot block incoming searches.",
        ],
      },
      {
        eyebrow: "02 / HTTP framing and queries",
        title: "Parse partial reads until `\\r\\n\\r\\n`.",
        body: [
          "TCP delivers bytes, not messages. `HttpConnection` buffers incremental socket reads until the header terminator arrives, parses the URI and headers, routes `/static/` paths through `FileReader` (guarding against directory traversal), and passes `/query` terms into the course's inverted-index `QueryProcessor` to format ranked HTML results.",
        ],
      },
      {
        eyebrow: "03 / Coursework scope",
        title: "What came from the course and what is in the repo.",
        body: [
          "The repository combines my systems implementation with CSE 333 starter scaffolding, static indexing libraries (`libhw1`–`libhw3`), and GoogleTest suites for `FileReader`, `HttpConnection`, `HttpUtils`, `ServerSocket`, and `ThreadPool`. Note that `HttpServer.cc` in the public upload retains some starter stubs alongside the implemented networking and thread-pool components.",
        ],
      },
    ],
  },
  xv6: {
    slug: "xv6",
    title: "xv6",
    category: "Operating systems",
    context: "Operating systems coursework · RISC-V + QEMU",
    headline: "Follow a shell command across the system-call boundary.",
    summary:
      "Operating-systems lab work on MIT's RISC-V xv6 teaching kernel running in QEMU. Working inside a small, readable Unix kernel let me trace how user-space shell commands cross into kernel traps, process tables, virtual memory, file descriptors, and a buddy memory allocator.",
    cover: "/project-media/xv6.webp",
    coverAlt: "xv6 terminal showing a running Unix-like file system and shell commands",
    accent: "#ff7367",
    stack: ["C", "RISC-V", "QEMU", "GDB", "Unix"],
    sourceUrl: "https://github.com/Benjaminnnnnn/xv6",
    metrics: [
      { value: "RISC-V", label: "64-bit target architecture in QEMU" },
      { value: "C", label: "freestanding kernel and user utilities" },
      { value: "GDB", label: "kernel-level debugging over QEMU stub" },
    ],
    chapters: [
      {
        eyebrow: "01 / Why xv6",
        title: "An operating system small enough to hold in your head.",
        body: [
          "Unlike Linux, xv6 fits processes, traps, virtual memory, a logging file system, and spinlocks into a few thousand lines of C. Reading and stepping through it in `qemu-gdb` turned abstractions like page tables and context switches (`swtch.S`) into concrete registers and pointers.",
        ],
      },
      {
        eyebrow: "02 / Crossing the boundary",
        title: "Connect user utilities to kernel resource management.",
        body: [
          "The repository contains the course lab setup spanning user-space shell utilities and kernel allocation (`buddy.o` and `list.o` wired into the RISC-V kernel build). Tracing a command from `sh` through `usys.S` into `syscall.c` made the exact cost and isolation boundary of every OS call clear.",
        ],
      },
      {
        eyebrow: "03 / Attribution",
        title: "Credit the upstream teaching kernel clearly.",
        body: [
          "The base xv6 kernel and bundled lwIP networking sources belong to MIT and their upstream authors. This entry documents my operating-systems coursework on top of that teaching kernel without claiming authorship of xv6 itself.",
        ],
      },
    ],
  },
} as const satisfies Record<(typeof projectOrder)[number], PortfolioProject>;

export type PortfolioProjectSlug = keyof typeof portfolioProjects;

export const projects: readonly PortfolioProject[] = projectOrder.map((slug) => portfolioProjects[slug]);

export function isPortfolioProjectSlug(slug: string): slug is PortfolioProjectSlug {
  return Object.hasOwn(portfolioProjects, slug);
}

export function getNextProject(slug: PortfolioProjectSlug) {
  const index = projectOrder.indexOf(slug);
  const nextSlug = projectOrder[(index + 1) % projectOrder.length];
  return portfolioProjects[nextSlug];
}
