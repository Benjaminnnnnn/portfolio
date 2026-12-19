import type { Metadata } from "next";
import { withBasePath } from "../lib/base-path";
import { ThemeModeProvider } from "../components/site/ThemeModeProvider";
import { ProjectTransition } from "../components/site/ProjectTransition";
import "./original.css";
import "./globals.css";
import "./project-studies.css";
import "./project-art-direction.css";
import "./specimens.css";
import "./work.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://benjaminnnnnn.github.io/portfolio"),
  title: {
    default: "Benjamin Zhuang — Software Engineer · CMU",
    template: "%s — Benjamin Zhuang",
  },
  description:
    "Benjamin Zhuang, a master's student at Carnegie Mellon. Web applications, systems projects, and engineering notes with code and experiments.",
  keywords: [
    // Who
    "Benjamin Zhuang", "Zheyi Zhuang", "Carnegie Mellon University", "CMU", "portfolio", "resume",
    // Roles recruiters search for
    "software engineer", "software engineering intern", "new grad software engineer",
    "backend engineer", "full-stack engineer", "systems engineer", "iOS developer",
    // Domains
    "database systems", "distributed systems", "cloud computing", "operating systems",
    "backend development", "web development", "DevOps", "CI/CD",
    // Languages and tools
    "Python", "Go", "Java", "C", "C++", "TypeScript", "JavaScript", "Swift",
    "React", "Next.js", "Node.js", "PostgreSQL", "MongoDB", "SQL", "Docker", "Kubernetes",
  ],
  authors: [{ name: "Benjamin Zhuang", url: "https://github.com/Benjaminnnnnn" }],
  icons: { icon: withBasePath("/icon.svg") },
  // Link previews for LinkedIn, Slack, email. Project pages override title/url.
  openGraph: {
    type: "website",
    siteName: "Benjamin Zhuang",
    images: [{ url: "/preview.png", width: 1200, height: 630, alt: "Benjamin Zhuang portfolio" }],
  },
  twitter: { card: "summary_large_image" },
  verification: { google: "EnT0dRSecixANBMwGzTzwdn6-52P7-OEDK-ccecpJhs" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"&&t!=="system")t="system";var r=t==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):t;document.documentElement.classList.add(r);document.documentElement.dataset.theme=r;document.documentElement.dataset.themeMode=t}catch(e){document.documentElement.classList.add("light");document.documentElement.dataset.theme="light";document.documentElement.dataset.themeMode="system"}})()`,
          }}
        />
      </head>
      <body>
        <ThemeModeProvider><ProjectTransition>{children}</ProjectTransition></ThemeModeProvider>
      </body>
    </html>
  );
}
