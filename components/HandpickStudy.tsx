"use client";

import Image from "next/image";
import { portfolioProjects } from "@/data/portfolio-projects";
import { withBasePath } from "@/lib/base-path";
import { HandpickReview } from "./HandpickReview";
import styles from "./Handpick.module.css";
import { useLocale } from "./site/LocaleProvider";

const screens = {
  en: [
    ["organize", "Start with a trip, not 10,000 photos", "Handpick groups photos from Vernazza and Kyoto by trip"],
    ["review", "File into albums without leaving the swipe", "A coastal photo with Undo, Keep, Delete and album shortcuts"],
    ["albums", "Turn a messy roll into finished albums", "Personal photo albums with custom cover photos"],
  ],
  zh: [
    ["organize", "從一趟旅行開始，不用面對上萬張照片", "Handpick 依旅行把韋爾納扎和京都的照片分好組"],
    ["review", "邊滑就能收進相簿，不用跳出畫面", "一張海岸照片，下方有 Undo、Keep、Delete 和相簿捷徑"],
    ["albums", "把雜亂的相簿整理成挑好的回憶", "設了自訂封面的個人相簿"],
  ],
};

const copy = {
  en: {
    region: "Handpick screenshots",
    keepTitle: "Stop holding the previous photo in your head.",
    keep: [
      "Swiping one by one through six nearly identical shots forces you to remember whether the last take was sharper. I grouped bursts and near-duplicates side by side so you can compare them directly, bounded to 180 seconds from the first shot so two hours of sightseeing never chain into one false group.",
      "Handpick Plus surfaces a suggested pick. One tap on Keep First saves that shot and moves the rest into Handpick's Trash while leaving everything untouched in your iOS library.",
    ],
    explore: "Explore Handpick ↗",
    similarAlt: "Handpick groups three portraits of a puppy and suggests the first one to keep.",
    undoTitle: "Fast swipes only feel safe when Undo is instant.",
    undo: [
      "A confirmation popup after every swipe kills momentum; no safety net makes people afraid to delete anything. I kept swiping single-step and wired Undo to reverse deletions, album filings, and Keep First actions in the exact order you took them.",
      "Try Delete, then Undo on the sample card.",
    ],
    trashTitle: "Make actual deletion a separate, calm moment.",
    trash:
      "Handpick's Trash shows the whole batch and how much storage you are about to reclaim. You can rescue individual shots, recover everything, or confirm once through PhotoKit. Even after that, iOS Photos keeps the originals in Recently Deleted for 30 days.",
    github: "View on GitHub ↗",
    trashAlt: "Handpick Trash with 12 photos and options to delete or recover all",
  },
  zh: {
    region: "Handpick 截圖",
    keepTitle: "不用靠腦袋記上一張拍得好不好。",
    keep: [
      "面對六張幾乎長一樣的連拍，一張一張滑得一直回想剛才那張有沒有比較清楚。所以我把連拍和相似照並排攤開讓你直接比，同時把分組範圍卡在第一張起算 180 秒內，避免整趟行程不同時段的照片被硬湊成同一組。",
      "Handpick Plus 會先幫你挑一張推薦的；點一下 Keep First 就留下它，其他先進 Handpick 的垃圾桶，原本的 iOS 相簿這時候都還不會動到。",
    ],
    explore: "認識 Handpick ↗",
    similarAlt: "Handpick 把三張小狗的照片分成一組，並建議保留第一張。",
    undoTitle: "滑得快的前提，是滑錯能馬上救回來。",
    undo: [
      "每刪一張就跳確認視窗會讓人很煩，但沒有退路又會不敢動手。所以我讓整理維持單步操作，並把 Undo 做成能照原本順序還原刪除、歸類相簿和 Keep First。",
      "用左邊的範例試試看：先點 Delete，再點 Undo。",
    ],
    trashTitle: "真正刪除，留到最後一次確認。",
    trash:
      "Handpick 的垃圾桶會把這批照片和能清出的空間一次列給你看。你可以隨時救回幾張、全部復原，或透過 PhotoKit 一次確認刪除；刪完之後，iOS 內建的「照片」還是會在「最近刪除」幫你多留 30 天。",
    github: "在 GitHub 查看 ↗",
    trashAlt: "Handpick 垃圾桶裡有 12 張照片，可以全部刪除或全部復原",
  },
};

export function HandpickStudy() {
  const project = portfolioProjects.handpick;
  const lang = useLocale().locale === "zh-TW" ? "zh" : "en";
  const t = copy[lang];
  return (
    <div className={styles.study}>
      <div className={styles.phones} role="region" aria-label={t.region}>
        {screens[lang].map(([name, caption, alt]) => (
          <figure key={name}>
            <Image src={withBasePath(`/project-media/handpick/${name}.webp`)} width={708} height={1380} alt={alt} loading="eager" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <section className={styles.row}>
        <div>
          <h2>{t.keepTitle}</h2>
          {t.keep.map(text => <p key={text}>{text}</p>)}
          <a href="https://handpick-dco.pages.dev/" target="_blank" rel="noreferrer">{t.explore}</a>
        </div>
        <Image className={styles.similar} src={withBasePath("/project-media/handpick/similar.webp")} width={720} height={1015} alt={t.similarAlt} />
      </section>
      <section className={styles.row}>
        <HandpickReview />
        <div>
          <h2>{t.undoTitle}</h2>
          {t.undo.map(text => <p key={text}>{text}</p>)}
        </div>
      </section>
      <section className={styles.row}>
        <div>
          <h2>{t.trashTitle}</h2>
          <p>{t.trash}</p>
          <a href={project.sourceUrl} target="_blank" rel="noreferrer">{t.github}</a>
        </div>
        <Image className={styles.trash} src={withBasePath("/project-media/handpick/trash.webp")} width={708} height={1380} alt={t.trashAlt} />
      </section>
    </div>
  );
}
