import { profile } from "@/lib/site";

// About, contact and privacy. Rendered as HTML pages and as the Markdown
// copies agents read (see lib/agent-markdown.ts), so keep facts here only.
export type InfoSection = { title: string; body: readonly string[] };

export type InfoPage = {
  slug: "about" | "contact" | "privacy";
  title: string;
  description: string;
  schemaType: "AboutPage" | "ContactPage" | "WebPage";
  sections: readonly InfoSection[];
};

export const infoPages = {
  about: {
    slug: "about",
    title: "About Benjamin Zhuang",
    description:
      "Benjamin Zhuang is a software engineer and Carnegie Mellon Master of Software Engineering graduate who builds AI products, iOS/web apps, and backend systems.",
    schemaType: "AboutPage",
    sections: [
      {
        title: "Who I am",
        body: [
          `I'm ${profile.name} (${profile.alternateName}), a software engineer based in Pittsburgh with a Master of Software Engineering from Carnegie Mellon University and a B.S. in Computer Science from the University of Washington.`,
          "At Microsoft, I built people-identification and IntelliFrame components for Teams Rooms, cutting inference latency and lifting automated ML pipeline test coverage from 70% to 99%. At PicCollage, I built shared web editor SDK features used across five products (100K monthly active users) and placed Top 3 of 31 at Innofest 2026 with Companion. At CMU, I also served as a Quality Assurance TA.",
        ],
      },
      {
        title: "What I build",
        body: [
          "I gravitate toward problems where messy real-world inputs meet strict reliability or privacy constraints: training a 3D Gaussian Splatting city block inside a 16 GB laptop (city-3d), shipping an on-device iOS photo organizer on the App Store (Handpick), building an on-premise enterprise biomechanics app for MSA Safety (MotionSense), locking down an LLM refund tool behind deterministic server checks (Tartan Tickets), and running seven distributed systems across AWS, Google Cloud, and Azure.",
          "I work primarily in TypeScript, Python, Swift, Go, Java, C++, and C, across backend services, distributed systems, full-stack web, and native iOS.",
        ],
      },
      {
        title: "How these case studies are written",
        body: [
          "Every case study separates my own work from team and course scaffolding, names the trade-offs and failure modes I actually ran into, and links directly to source code or recorded measurements where public. When a repository is private, the page says so plainly.",
        ],
      },
    ],
  },
  contact: {
    slug: "contact",
    title: "Contact",
    description: `How to reach Benjamin Zhuang about software engineering roles, collaborations, or questions about a project: email ${profile.email}.`,
    schemaType: "ContactPage",
    sections: [
      {
        title: "Email",
        body: [
          `The best way to reach me is email: ${profile.email}. Recruiters are welcome; including the role, team, and location helps me reply with the right details.`,
        ],
      },
      {
        title: "Elsewhere",
        body: [
          `LinkedIn: ${profile.linkedin}. GitHub: ${profile.github}, where most of the projects on this site are published. My résumé is at ${profile.resume}.`,
        ],
      },
      {
        title: "Location",
        body: [
          `I'm based in ${profile.locality}, Pennsylvania, at Carnegie Mellon University, and work in US Eastern time.`,
        ],
      },
      {
        title: "Before you write",
        body: [
          "If you're asking about a specific project, the case study usually links its source, tests, and recorded results. Some repositories belong to a course or a team and are private; those pages say so, and I can walk through the work on a call instead.",
        ],
      },
    ],
  },
  privacy: {
    slug: "privacy",
    title: "Privacy",
    description:
      "This site has no analytics, no cookies, and no tracking. It stores two display preferences in your browser and is hosted on GitHub Pages.",
    schemaType: "WebPage",
    sections: [
      {
        title: "What this site collects",
        body: [
          "Nothing. There are no analytics, advertising, cookies, forms, or third-party scripts. Fonts, images, 3D models, and music are served from this site itself.",
        ],
      },
      {
        title: "What stays in your browser",
        body: [
          "Two preferences are saved in your browser's local storage so they survive a reload: \"theme\" (light, dark, or automatic) and \"sound\" (whether the background music plays). They never leave your device, and clearing site data removes them.",
        ],
      },
      {
        title: "Hosting",
        body: [
          "The site is a static export hosted on GitHub Pages. GitHub may log visitors' IP addresses for security and operation of the service; see the GitHub Privacy Statement at https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement. I don't have access to those logs.",
        ],
      },
      {
        title: "Links and email",
        body: [
          `Links to GitHub, LinkedIn, and project demos take you to sites with their own privacy policies. If you email me at ${profile.email}, I use your message only to reply and don't share it.`,
        ],
      },
    ],
  },
} as const satisfies Record<InfoPage["slug"], InfoPage>;

export const infoPageOrder = ["about", "contact", "privacy"] as const;
