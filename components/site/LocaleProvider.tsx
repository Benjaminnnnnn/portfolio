"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { kindsZh } from "@/data/projects-zh-TW";

// Site chrome and home-page copy in English and Traditional Chinese. Case-study copy
// lives in data/projects-zh-TW.ts and is switched with <L> below.
export type Locale = "en" | "zh-TW";
type Pair = readonly [string, string];

const en = {
  language: "Language",
  // Header and status chrome
  brandAria: "Benjamin Zhuang home",
  navAria: "Primary navigation",
  work: "WORK",
  contact: "CONTACT",
  resume: "Resume[↓]",
  resumeAria: "Preview resume PDF (opens in a new tab)",
  theme: "THEME",
  themeNames: { light: "light", dark: "dark", system: "system" },
  sound: "SOUND",
  help: "Press [L] for light mode, [D] for dark mode, [A] for auto mode, or click THEME. Press [S] to pause or resume background music, or click SOUND; your choice is saved in this browser. [T] scroll to top, [B] scroll to bottom.",
  pittsburgh: "PITTSBURGH",
  scrollTop: "Scroll to top",
  loading: "Loading",
  // Hero
  discipline: "Software\nEngineering",
  heroDescription: "I'm Benjamin Zhuang, a master's graduate from Carnegie Mellon. I build AI applications and study the systems that run underneath them.",
  heroLines: ["HELLO, I'M BENJAMIN.", "I BUILD THINGS", "AND BRING TASTE."] as readonly string[],
  // About
  aboutEyebrow: "ABOUT / 01",
  photoAlt: "Benjamin Zhuang personal photo",
  about: [
    "I’m a product-minded software engineer shipping AI applications, iOS/web products, and the distributed systems that power them—from LLM-driven workflows to fault-tolerant job queues.",
    "Previously at Microsoft, I worked on production people identification for Teams Rooms. Completed my master’s at Carnegie Mellon, I’m looking to join a team where I can own high-impact products end to end.",
  ] as readonly string[],
  // Work
  workTitle: "Selected work",
  allRepos: "All repositories on GitHub",
  readCaseStudy: "Read {title} case study",
  kinds: {} as Record<string, string>,
  // Purpose
  purposePrimary: ["BUILD IT", "THEN", "TEST IT"] as readonly string[],
  purposeSecondary: ["FOLLOW", "THE", "DETAILS"] as readonly string[],
  principles: [["Read the", "source."], ["Trace the", "request."], ["Test what", "can fail."], ["Write down", "what changed."]] as readonly Pair[],
  purposeFinal: ["KEEP", "LEARNING"] as readonly string[],
  // Contact
  contactAria: "Let's create something extraordinary",
  contactWords: ["Let's", "Create", "Something", "Extraordinary"] as readonly string[],
};

const zhTW: typeof en = {
  language: "語言",
  brandAria: "Benjamin Zhuang 首頁",
  navAria: "主選單",
  work: "作品",
  contact: "聯絡我",
  resume: "履歷[↓]",
  resumeAria: "在新分頁預覽履歷 PDF",
  theme: "主題",
  themeNames: { light: "淺色", dark: "深色", system: "跟隨系統" },
  sound: "音樂",
  help: "快捷鍵：[L] 淺色、[D] 深色、[A] 跟隨系統，也可以直接點「主題」。[S] 開關背景音樂，或點「音樂」，設定會保存在這個瀏覽器。[T] 回到頂端，[B] 跳到底部。",
  pittsburgh: "匹茲堡",
  scrollTop: "回到頂端",
  loading: "載入中",
  discipline: "軟體\n工程",
  heroDescription: "我是 Benjamin Zhuang，畢業於卡內基美隆大學的碩士生。專注開發 AI 應用，也深入鑽研背後的系統架構。",
  heroLines: ["嗨，我是 BENJAMIN。", "喜歡動手打造，", "更講究品味。"],
  aboutEyebrow: "關於我 / 01",
  photoAlt: "Benjamin Zhuang 的個人照",
  about: [
    "我是重視產品思維的軟體工程師，擅長打造並上線 AI 應用、iOS 與 Web 產品，以及背後支撐的分散式系統；從 LLM 驅動的工作流程到具備容錯機制的任務佇列，都有實際開發經驗。",
    "曾任職於 Microsoft，開發 Teams Rooms 已正式上線的人員辨識功能。目前已取得卡內基美隆大學碩士學位，希望加入能讓我端到端主導高影響力產品的團隊。",
  ],
  workTitle: "精選作品",
  allRepos: "查看 GitHub 上的所有專案",
  readCaseStudy: "查看 {title} 專案介紹",
  kinds: kindsZh,
  purposePrimary: ["先做出來", "再", "測到穩"],
  purposeSecondary: ["魔鬼", "藏在", "細節裡"],
  principles: [["讀懂", "原始碼。"], ["追蹤", "請求流程。"], ["可能出錯的", "都先測過。"], ["改了什麼", "都寫下來。"]],
  purposeFinal: ["持續", "學習"],
  contactAria: "一起打造出色的產品",
  contactWords: ["一起", "打造", "出色的", "產品"],
};

const copy = { en, "zh-TW": zhTW };

// Each language is listed in its own script, whatever the current locale.
export const localeNames: Record<Locale, string> = { en: "English", "zh-TW": "繁體中文" };

type LocaleContextValue = { locale: Locale; t: typeof en; setLocale?: (locale: Locale) => void };

// Without a provider (info pages) the chrome renders English and hides the switch.
const LocaleContext = createContext<LocaleContextValue>({ locale: "en", t: en });

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    if (window.localStorage.getItem("locale") === "zh-TW") setLocale("zh-TW");
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    return () => { document.documentElement.lang = "en"; };
  }, [locale]);

  const choose = (next: Locale) => {
    window.localStorage.setItem("locale", next);
    setLocale(next);
  };

  return <LocaleContext.Provider value={{ locale, t: copy[locale], setLocale: choose }}>{children}</LocaleContext.Provider>;
}

export const useLocale = () => useContext(LocaleContext);

// Picks the copy for the current language. Server components pass both versions,
// so the page keeps one structure and only the words change.
export function L({ en, zh }: { en: ReactNode; zh?: ReactNode }) {
  return <>{useLocale().locale === "zh-TW" && zh != null ? zh : en}</>;
}
