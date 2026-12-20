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
  demoUrl?: string;
  metrics: readonly ProjectMetric[];
  chapters: readonly ProjectChapter[];
  evidence?: readonly { label: string; href: string }[];
};

export const projectOrder = [
  "city-3d", "handpick",
  "poreia", "ppe-motion", "cloud",
  "tartan-tickets", "companion", "splendor",
  "algo-explorer", "simple-db", "petclinic-devops",
  "333gle", "xv6", "cypress", "leetcode-clone", "cliphop",
] as const;

export const portfolioProjects = {
  ...systemsProjects,
  "city-3d": {
    slug: "city-3d",
    title: "city-3d",
    category: "3D reconstruction",
    context: "Independent research · trained on one laptop",
    headline: "Walk around it once. Then walk around it in the browser.",
    summary:
      "Turns a phone video into a 3D scene you can fly through in the browser. It finds the cameras, trains Gaussian splats in blocks small enough for a 16 GB laptop, and streams the result in pieces.",
    cover: "/project-media/city-3d/demo-poster.webp",
    coverAlt: "The city-3d upload page: a progress list beside a 3D view of a barn",
    accent: "#4c6fae",
    study: {
      title: "A city block in 3D, trained on a 16 GB laptop",
      finding: "Training the block in four pieces matched the image quality of a single run and cut peak memory by 16%, at 3.7 times the training time.",
      figures: [
        { value: "25.24 dB", label: "image quality in four pieces, 25.14 in one" },
        { value: "6.4 GB", label: "peak memory in four pieces, 7.7 in one" },
        { value: "0.38 dB", label: "extra loss where pieces join, target under 0.5" },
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
      { eyebrow: "01 / Cameras", title: "Work out where every photo was taken.", body: ["Blurred and repeated frames are dropped, then COLMAP recovers the position of each remaining photo. On the public Barn scene all 410 photos landed in one model, a median 1.2 cm from the benchmark's own camera positions."] },
      { eyebrow: "02 / Blocks", title: "Cut the scene up so it fits in memory.", body: ["A large scene is split into an overlapping grid. Each block trains by itself, keeps only its own core, and is merged with its neighbours. On one MatrixCity block, four pieces matched the quality of a single run with a lower memory peak. The joins cost 0.38 dB, under the 0.5 dB target.", "More overlap helps the joins. At half the training steps, going from 10% to 30% overlap cut the seam gap from 0.90 dB to 0.42 dB."] },
      { eyebrow: "03 / Streaming and limits", title: "Send the near parts first.", body: ["The viewer streams levels of detail as the camera moves. The city block first ran at 10 frames per second. The cause was splat size on screen, not splat count; capping the radius brought the median to 67 on an M1 Pro, though about one frame in twenty is still slow.", "Shape is the weak point. Measured against laser scans and exact city geometry, the surfaces are noisy: F1 is 0.12 at half a metre on the city block. The pictures look right from where photos were taken and fall apart further away.", "Coverage decides quality. Five of the six worst test views look out over the edge of the block, where a median of 15 or 16 training images see each point. Those views score 17 to 23 dB, and training the block in one piece does not fix them."] },
    ],
  },
  poreia: {
    slug: "poreia",
    title: "Poreia",
    category: "AI travel planner",
    context: "Solo product design and engineering",
    headline: "A trip plan you can change one stop at a time.",
    summary:
      "Poreia turns a sentence into a day-by-day itinerary. I built it for the moment you open the map and realize lunch is on the wrong side of town. Move one stop and the schedule, map and daily estimates change together.",
    cover: "/project-media/poreia/tour-poster.webp",
    coverAlt: "Poreia’s Kyoto itinerary. A traveler spots a detour on the map, moves Nishiki Market to Day 3 and checks the new daily costs.",
    accent: "#bc4323",
    stack: ["Next.js", "React", "TypeScript", "Hono", "Cloudflare Workers", "Supabase", "PostgreSQL", "Drizzle", "Zod", "Leaflet"],
    sourceUrl: "https://github.com/Benjaminnnnnn/poreia",
    demoUrl: process.env.NEXT_PUBLIC_POREIA_URL || "https://poreia-five.vercel.app/demo",
    study: {
      title: "Three days in Kyoto, one lunch out of place",
      finding: "On Day 1, lunch at Nishiki Market takes you across the river and straight back. Day 3 already takes you into the city. I moved lunch there and kept every stop.",
      figures: [
        { value: "3.65 → 0.68 km", label: "Day 1, straight lines between stops" },
        { value: "4.34 → 5.53 km", label: "Day 3, measured the same way" },
        { value: "¥10,800", label: "Estimated activity costs across all three days, unchanged" },
      ],
    },
    metrics: [
      { value: "10 stops", label: "in the three-day Kyoto example, before and after the edit" },
      { value: "¥2,500", label: "estimated lunch cost moved from Day 1 to Day 3" },
      { value: "¥10,800", label: "estimated activity total in both versions" },
    ],
    chapters: [
      {
        eyebrow: "01 / Product",
        title: "Let people keep the parts they like.",
        body: [
          "A traveler can ask for a slower trip in plain language. When they already know exactly what needs to change, asking for a whole new itinerary risks losing a good morning or a carefully chosen dinner.",
          "I gave those decisions separate controls. A follow-up prompt revises the trip. Moving a stop edits the itinerary directly, keeping the stop’s time, cost and coordinates together. The full editor also supports drag and drop, notes and sharing.",
        ],
      },
      {
        eyebrow: "02 / Data",
        title: "One itinerary drives every view.",
        body: [
          "The schedule reads the ordered activities for a day. Leaflet draws the stops with coordinates, and the budget adds the estimates attached to those same activities. A move needs no new model call.",
          "The Kyoto distances sum the great-circle distance between consecutive coordinates. They illustrate the detour in this sample. Streets, transit, opening hours and travel time still need a traveler’s judgment.",
        ],
      },
      {
        eyebrow: "03 / Reliability",
        title: "Where the checks stop.",
        body: [
          "A Cloudflare Worker parses the model response with Zod and compares the destination with the request. If the destinations disagree, it can request one correction. Refinements must stay in the original destination, and the service carries day notes forward.",
          "Those checks establish the shape of a trip. They cannot confirm a price or a reservation. The next test I’d run is whether travelers can fix a detour, explain the budget change and share the revised plan without starting over.",
        ],
      },
    ],
  },
  "tartan-tickets": {
    slug: "tartan-tickets",
    title: "Tartan Tickets",
    category: "AI agent safety",
    context: "CMU 17-643 Quality Management · four-person team",
    headline: "An assistant that can refund money needs more than a prompt.",
    summary:
      "A course ticketing platform with Scotty, an LLM assistant that looks up orders, buys tickets, and issues refunds through tool calls. I built the refund capability and the guards around it: the model can ask for a refund, but it cannot decide one.",
    cover: "/project-media/tartan-tickets.webp",
    coverAlt: "Tartan Tickets events page with the Scotty assistant panel open, showing its greeting and three quick actions",
    accent: "#b30000",
    stack: ["TypeScript", "Node.js", "Express", "React", "PostgreSQL", "TypeORM", "OpenAI SDK", "LiteLLM", "Prometheus", "Grafana", "Playwright", "k6"],
    sourceUrl: "https://github.com/CMU-643/17643-s26-team04",
    sourceStatus: "private",
    metrics: [
      { value: "10 tools", label: "the assistant can call" },
      { value: "1 refund", label: "at most per assistant turn" },
      { value: "$10,000", label: "ceiling before a person takes over" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "Start from a course codebase.",
        "body": [
          "Tartan Tickets is the starter project for CMU's Quality Management course: a React frontend, Express services, PostgreSQL, and a Prometheus and Grafana stack. The course staff added Scotty, an assistant that calls tools through an OpenAI-compatible gateway.",
          "Each teammate took one capability to make safe enough to launch. Mine was refunds."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "The model proposes. The service decides.",
        "body": [
          "A refund passes checks the model cannot skip: a signed-in user, an explicit confirmation, valid input, ownership of the order, no earlier refund, an event that has not ended, and an amount under the ceiling. The user's identity comes from the session token on the server, never from the model's tool arguments.",
          "The order moves to refund-pending in a guarded transaction before the payment provider is called with an idempotency key. If that call fails, a sweep every five minutes asks the provider what happened to orders stuck for ten minutes, then completes or rolls back the refund."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "What I built, and what I didn't.",
        "body": [
          "Besides refunds I added the session middleware Scotty's tools rely on, Prometheus metrics, Grafana dashboards, alert rules, Playwright end-to-end tests, and k6 load tests. Teammates hardened purchasing, order lookup, and event discovery.",
          "The platform and the first version of Scotty came from the course staff, and the repository is private."
        ]
      }
    ],
  },
  companion: {
    slug: "companion",
    title: "Companion",
    category: "3D collectibles app",
    context: "Hackathon MVP · two-person team",
    headline: "Photograph an object. Keep it as a 3D collectible.",
    summary:
      "An iPhone app that turns a photo of a real object into a textured 3D model to spin, keep, and arrange in a personal collection. A small API hands the photo to an image-to-3D model and converts the result for iOS.",
    cover: "/project-media/companion.webp",
    coverAlt: "Companion landing page: the headline 'Bring your collectibles to life' surrounded by floating collectible objects",
    accent: "#1e8a5e",
    stack: ["Swift", "SwiftUI", "WidgetKit", "Node.js", "Hono", "Zod", "Next.js", "React Three Fiber", "Meshy 6 via Wavespeed"],
    sourceUrl: "https://github.com/Benjaminnnnnn/companion",
    sourceStatus: "private",
    demoUrl: "https://companion-eight-zeta.vercel.app",
    metrics: [
      { value: "1 photo", label: "in, one textured model out" },
      { value: "30,000", label: "triangle target per model" },
      { value: "USDZ", label: "converted once, then cached" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "A shelf for things you care about.",
        "body": [
          "Companion was built in a week as a hackathon MVP. You photograph an object, wait while a model is generated, and get a 3D collectible that lives in a gallery and on home screen widgets."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "Submit, poll, convert once.",
        "body": [
          "The API sends the photo to Meshy 6 through Wavespeed and returns a prediction ID, which the app polls. The first time a prediction completes, the server downloads the GLB, converts it to USDZ with a Python script, and caches the result so later polls and downloads reuse it.",
          "Routes are described with Zod schemas that also generate the OpenAPI document. The model provider, converter, and cache sit behind small interfaces, so the generation flow reads top to bottom."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "What is real and what is a mock-up.",
        "body": [
          "The 3D generation path is real. The web landing page is a marketing mock-up: its user counts, rating, and community screens are placeholder content, and its object pictures are image-model renders rather than app output.",
          "I worked on the iOS interface, widgets, model rendering, the web app, and the API scaffold, with one teammate. The repository is private."
        ]
      }
    ],
  },
  "ppe-motion": {
    slug: "ppe-motion",
    title: "MotionSense",
    category: "Motion-capture analytics",
    context: "CMU MSE practicum · sponsored by MSA Safety",
    headline: "Does the gear change how a firefighter moves?",
    summary:
      "Our team built MotionSense so MSA Safety engineers could compare how the same firefighter moves in different protective equipment. The browser workspace runs locally, keeping Xsens recordings on the operator’s machine.",
    cover: "/project-media/specimens/motion-sense-poster.webp",
    coverAlt: "A firefighter wearing an MSA G1 breathing apparatus beside a simulated squat with knee flexion tracking",
    coverCaption: "Photo © MSA Safety, LLC. The simulated angles do not measure G1 performance.",
    accent: "#157a3c",
    stack: ["Python", "FastAPI", "NumPy", "SciPy", "OpenSim", "SQLite", "Parquet", "React", "Three.js", "TypeScript", "Playwright"],
    sourceUrl: "https://bitbucket.org/msasafety/kinematic-analysis",
    sourceStatus: "private",
    metrics: [
      { value: "A / B", label: "matched trials with one gear change" },
      { value: "9", label: "measurement rules the code must hold to" },
      { value: "127.0.0.1", label: "captures stay on the operator's machine" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "Matching the trials",
        "body": [
          "Each MVNX recording carries a subject, equipment configuration and protocol. Matching the subject, task and protocol lets an engineer change one piece of gear and inspect the difference in each metric. Missing measurements stay missing. The tool reports differences without ranking the gear."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "Find the tasks in the motion.",
        "body": [
          "A study is usually captured without pausing between exercises. The tool drafts task boundaries from joint-angle movement: where the body goes still, and where one exercise flows into the next. With a protocol chosen, it cuts the recording into exactly the tasks that protocol prescribes. The operator confirms the boundaries before they count.",
          "The backend is one domain model with adapters for Xsens files, OpenSim, SQLite, and Parquet. Dependencies point inward, and a test fails when they do not. The browser's API types are generated from the backend schema."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "Driving the anatomical model",
        "body": [
          "MotionSense maps 23 Xsens segments onto a rigged anatomical model. Each bone follows its segment and the muscles blend across attachments. Engineers can hide the muscles or overlay time-aligned trials to inspect the same joint across configurations."
        ]
      }
    ],
  },
  handpick: {
    slug: "handpick",
    title: "Handpick",
    category: "iOS photo app",
    context: "Independent iOS app",
    headline: "Sort a camera roll in fewer decisions.",
    summary: "I built Handpick to group photos on your device. You can save a whole trip as a named album, pick a favorite from a burst, then swipe through the rest.",
    demoUrl: "https://apps.apple.com/us/app/handpick-photo-organizer/id6807108354",
    cover: "/project-media/handpick/review.webp",
    coverAlt: "Handpick on iPhone, reviewing a photo of the Italian coast with Keep, Delete and album shortcuts",
    accent: "#c0573f",
    stack: ["Swift", "SwiftUI", "PhotoKit", "Vision", "WidgetKit", "StoreKit", "Tuist"],
    sourceUrl: "https://github.com/Benjaminnnnnn/handpick",
    metrics: [
      { value: "4", label: "review states per photo" },
      { value: "1", label: "background scan at a time while reviewing" },
      { value: "30 days", label: "to recover a deleted photo in Photos" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "Name a trip without uploading photos.",
        "body": [
          "Handpick groups photos by date and location on the device. To name a trip, it sends coordinates to Apple’s geocoder. I cache successful place names locally to avoid repeated requests and retry failed lookups the next time the trip appears."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "Let people correct a suggestion.",
        "body": [
          "A blurry photo might be the only shot someone has of a moment. In Junk first, I show why Handpick flagged each photo and leave the decision to the person reviewing it.",
          "Tapping Keep hides that suggestion for 30 days. Keeping it again stops Handpick from suggesting it for good."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "Keep the next photo responsive.",
        "body": [
          "The scanner and the review screen share PhotoKit. On a cool phone, the scanner can read four photos at once. Opening a review deck limits it to one, leaving room for the next photo. Scanning pauses when iOS reports serious or critical thermal pressure."
        ]
      }
    ],
  },
  "algo-explorer": {
    slug: "algo-explorer",
    title: "AlgoExplorer",
    category: "AI learning tool",
    context: "Independent product",
    headline: "Pause an algorithm. See what changed.",
    summary:
      "Step through algorithms, inspect their state, and ask an AI tutor about the frame on screen. Code, explanations, and playback share the same workspace.",
    cover: "/project-media/algo-v2.webp",
    coverAlt: "Reworked AlgoExplorer: a finished A-star path glowing on a dark grid beside the AI tutor panel",
    accent: "#8d5bff",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Gemini", "ChatGPT"],
    sourceUrl: "https://github.com/Benjaminnnnnn/algo-explorer",
    metrics: [
      { value: "Frame by frame", label: "inspect each state transition" },
      { value: "Typed", label: "visualization state models" },
      { value: "2", label: "context-aware AI tutor modes" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "Pause before the next step.",
        "body": [
          "Playback controls let you pause, step, and replay the algorithm. The grid keeps the current state on screen."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "Ask about the current frame.",
        "body": [
          "The tutor receives the active frame with your question. Separate services connect the interface to Gemini and OpenAI."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "Check the explanations, too.",
        "body": [
          "Algorithm and browser tests are still on the README roadmap. The tutor also needs checked examples to test its explanations."
        ]
      }
    ],
  },
  splendor: {
    slug: "splendor",
    title: "Splendor",
    category: "Real-time multiplayer",
    context: "Four-person team project",
    headline: "One game board, shared by everyone in the room.",
    summary:
      "A browser version of Splendor with multiplayer lobbies, game rules, chat, and an AI advisor. A team project with tests from individual rules through browser play.",
    cover: "/project-media/splendor-v2.webp",
    coverAlt: "A four-player Splendor game: nobles, three tiers of cards, the token bank, and every player's tokens",
    accent: "#7357ff",
    stack: ["React", "TypeScript", "Node.js", "Express", "Socket.IO", "SQLite", "Playwright"],
    sourceUrl: "https://github.com/Benjaminnnnnn/splendor",
    metrics: [
      { value: "4", label: "engineers on the team" },
      { value: "5", label: "complementary testing layers" },
      { value: "Live", label: "multiplayer state and chat" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "Validate a move before sharing it.",
        "body": [
          "Purchasing cards, reserving cards, and taking tokens depend on the current turn and board state. The project separates these rules from HTTP and socket handling so an action can be checked before changing the game."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "Build the application as a team.",
        "body": [
          "Accounts, lobbies, chat, notifications, achievements, and an AI advisor sit around the game. React renders the client, while Express, Socket.IO, and SQLite support the server.",
          "This case study describes the team's application. The repository credits AI assistance for the UI, art, initial infrastructure, and documentation."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "Test the rules from several directions.",
        "body": [
          "The repository includes Vitest and Supertest, Playwright browser tests, fast-check property tests, and Stryker mutation testing. They check examples, generated cases, full browser flows, and whether assertions catch changed behavior."
        ]
      }
    ],
  },
  cypress: {
    slug: "cypress",
    title: "Cypress",
    category: "Workspace prototype",
    context: "Full-stack product build",
    headline: "Organize documents in a shared workspace.",
    summary:
      "A workspace prototype built with Next.js, Supabase, and Drizzle, with account access, workspace creation, and dashboard navigation.",
    cover: "/project-media/cypress-v2.webp",
    coverAlt: "Reworked Cypress landing page with a highlighted headline and the implemented feature list",
    accent: "#7d3cff",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Drizzle ORM", "PostgreSQL"],
    sourceUrl: "https://github.com/Benjaminnnnnn/cypress",
    metrics: [
      { value: "Next.js", label: "application routes" },
      { value: "PostgreSQL", label: "workspace data" },
      { value: "Drizzle", label: "typed database model" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "Start with accounts and workspaces.",
        "body": [
          "The public implementation includes login and signup routes, workspace creation, a dashboard, and sidebar navigation."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "Describe the data in TypeScript.",
        "body": [
          "Next.js provides the application routes, Supabase supplies backend services, and Drizzle describes the PostgreSQL model."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "Keep unfinished features visible.",
        "body": [
          "The README lists state-provider refactoring and AI capabilities as future work. This is a workspace prototype; the public source reviewed here does not establish a complete collaborative editor, version history, or AI summaries."
        ]
      }
    ],
  },
  "leetcode-clone": {
    slug: "leetcode-clone",
    title: "LeetCode Clone",
    category: "Developer learning",
    context: "Independent full-stack build",
    headline: "Keep the problem beside the code.",
    summary:
      "A coding-practice interface with problem browsing, an editor, examples, and submission feedback. Built with Next.js, TypeScript, and Firebase.",
    cover: "/project-media/leetcode-v2.webp",
    coverAlt: "Two Sum in the reworked coding workspace: problem statement, a hash-map solution in the editor, and test cases",
    accent: "#f4a72c",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase"],
    sourceUrl: "https://github.com/Benjaminnnnnn/leetcode-clone",
    metrics: [
      { value: "2-pane", label: "problem and editor workspace" },
      { value: "Typed", label: "React application state" },
      { value: "Instant", label: "submission feedback loop" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "Keep the problem and editor together.",
        "body": [
          "The interface brings the problem statement, examples, and editor into a shared workspace so they can be read together."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "Leave room for the code.",
        "body": [
          "The split layout separates reading from editing. Compact controls keep problem navigation close to the active task."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "Build the practice flow.",
        "body": [
          "The project connects a typed React interface to Firebase services. It is a coding-practice clone, with no claim of a production-grade isolated code-execution service."
        ]
      }
    ],
  },
  cliphop: {
    slug: "cliphop",
    title: "ClipHop",
    category: "Social video",
    context: "Independent product build",
    headline: "A video feed with room to explore.",
    summary:
      "A short-video application with profiles, topic browsing, uploads, and reactions, using Sanity for content and OAuth for sign-in.",
    cover: "/project-media/cliphop-v2.webp",
    coverAlt: "Reworked ClipHop night feed: topic chips, suggested creators, and a video post with a neon frame",
    accent: "#ff6b78",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Sanity", "OAuth 2.0"],
    sourceUrl: "https://github.com/Benjaminnnnnn/cliphop",
    metrics: [
      { value: "Feed", label: "topic-led video discovery" },
      { value: "Social", label: "profiles and reactions" },
      { value: "CMS", label: "structured Sanity content" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "Browse beyond the current clip.",
        "body": [
          "The central feed sits beside navigation for topics, search, and profiles. A viewer can move to related content while keeping the overall layout."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "Model clips and creators together.",
        "body": [
          "Sanity stores the content behind videos and creator profiles. The Next.js client renders it into the feed and account views."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "Add participation around playback.",
        "body": [
          "Account-aware actions let users publish and react to clips. The project focuses on application flows rather than custom video encoding or large-scale media delivery."
        ]
      }
    ],
  },
  "333gle": {
    slug: "333gle",
    title: "333gle",
    category: "Search systems",
    context: "UW CSE 333 coursework",
    headline: "From a browser request to matching documents.",
    summary:
      "A C++ course project connecting HTTP parsing, sockets, a thread pool, and indexed document search. Includes tests for the server's lower-level components.",
    cover: "/project-media/333gle.webp",
    coverAlt: "333gle search results page returning matches for a query",
    accent: "#f3a31b",
    stack: ["C++", "Multithreading", "In-memory indexing", "GDB", "Valgrind"],
    sourceUrl: "https://github.com/Benjaminnnnnn/333gle",
    metrics: [
      { value: "HTTP", label: "request and response handling" },
      { value: "Parallel", label: "multi-query execution" },
      { value: "C++", label: "memory-conscious implementation" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "Hand a connection to a worker.",
        "body": [
          "The server opens a listening socket and dispatches accepted connections through a thread pool. Each task carries the connection and index context needed to answer a request."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "Turn a query into a results page.",
        "body": [
          "The HTTP layer handles file and query requests. Query processing uses index-reader libraries from earlier coursework, and the server formats matching documents for the browser."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "Keep the course scope clear.",
        "body": [
          "The repository includes course-provided code and static indexing libraries, plus tests for files, HTTP handling, sockets, and the thread pool."
        ]
      }
    ],
  },
  xv6: {
    slug: "xv6",
    title: "xv6",
    category: "Operating systems",
    context: "Coursework on the xv6 teaching kernel",
    headline: "Trace a shell command into the kernel.",
    summary:
      "Operating-systems coursework using xv6 on RISC-V, with shell, utility, and allocator lab configuration in the repository.",
    cover: "/project-media/xv6.webp",
    coverAlt: "xv6 terminal showing a running Unix-like file system and shell commands",
    accent: "#ff7367",
    stack: ["C", "RISC-V", "QEMU", "Unix"],
    sourceUrl: "https://github.com/Benjaminnnnnn/xv6",
    metrics: [
      { value: "RISC-V", label: "instruction-set target" },
      { value: "Kernel", label: "process and memory work" },
      { value: "Labs", label: "shell, utilities, and allocation" },
    ],
    chapters: [
      {
        "eyebrow": "01 / Context",
        "title": "Read an operating system you can follow.",
        "body": [
          "xv6 is an existing teaching kernel. Its source exposes processes, system calls, files, memory, and locks in one repository. The upstream authors are credited in its README."
        ]
      },
      {
        "eyebrow": "02 / Implementation",
        "title": "Connect user programs to kernel behavior.",
        "body": [
          "The lab configuration covers shell work, utilities, and allocation. The repository provides a way to follow a command from user code into the kernel's resource handling."
        ]
      },
      {
        "eyebrow": "03 / Notes",
        "title": "Separate the teaching system from the lab work.",
        "body": [
          "The repository includes the xv6 kernel and third-party networking code. This page describes coursework on that system without claiming authorship of the kernel or every included feature."
        ]
      }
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
