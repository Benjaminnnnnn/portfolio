// One source for who the site is about, so metadata, JSON-LD, llms.txt and
// the Markdown copies of each page can't drift apart.
export const siteUrl = "https://benjaminnnnnn.github.io/portfolio";

export const profile = {
  name: "Benjamin Zhuang",
  alternateName: "Zheyi Zhuang",
  jobTitle: "Software Engineer",
  description:
    "Software engineer and Carnegie Mellon Master of Software Engineering graduate. Builds AI products, iOS/web apps, and backend systems. Previously at Microsoft (Teams Rooms) and PicCollage.",
  email: "benjaminzhuangjobs@outlook.com",
  locality: "Pittsburgh",
  region: "PA",
  country: "US",
  school: "Carnegie Mellon University",
  github: "https://github.com/Benjaminnnnnn",
  linkedin: "https://www.linkedin.com/in/benjamin-zhuang/",
  resume: `${siteUrl}/resume.pdf`,
} as const;

export const absoluteUrl = (path: string) => `${siteUrl}${path}`;
