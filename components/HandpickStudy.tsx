"use client";

import Image from "next/image";
import { portfolioProjects } from "@/data/portfolio-projects";
import { withBasePath } from "@/lib/base-path";
import { HandpickReview } from "./HandpickReview";
import styles from "./Handpick.module.css";
import { useLocale } from "./site/LocaleProvider";

const screens = {
  en: [
    ["organize", "Start with a trip", "Handpick groups photos from Vernazza and Kyoto by trip"],
    ["review", "Review one photo", "A coastal photo with Undo, Keep, Delete and album shortcuts"],
    ["albums", "File it in an album", "Personal photo albums with custom cover photos"],
  ],
  zh: [
    ["organize", "從一趟旅行開始", "Handpick 依旅行把韋爾納扎和京都的照片分好組"],
    ["review", "一次看一張", "一張海岸照片，下方有 Undo、Keep、Delete 和相簿捷徑"],
    ["albums", "收進相簿", "設了自訂封面的個人相簿"],
  ],
};

const copy = {
  en: {
    region: "Handpick screenshots",
    keepTitle: "Which of these three would you keep?",
    keep: ["Swiping through nearly identical shots meant remembering the last one. I put the takes side by side so you can compare them directly.", "Handpick Plus suggests a favorite. Tap Keep First to save that shot and move the other two to Handpick’s Trash. All three stay in your photo library."],
    explore: "Explore Handpick ↗",
    similarAlt: "Handpick groups three portraits of a puppy and suggests the first one to keep.",
    undoTitle: "What if you swipe by mistake?",
    undo: ["I wanted people to move quickly through a trip without a confirmation after every swipe. Undo brings the last photo straight back.", "Try Delete, then Undo with the sample photo."],
    trashTitle: "Emptying Trash is a separate decision.",
    trash: "Handpick shows the whole batch and how much space it takes up. You can recover everything or confirm the deletion through PhotoKit. Photos then keeps the originals in Recently Deleted for 30 days.",
    github: "View on GitHub ↗",
    trashAlt: "Handpick Trash with 12 photos and options to delete or recover all",
  },
  zh: {
    region: "Handpick 截圖",
    keepTitle: "這三張，你會留哪一張？",
    keep: ["在幾乎一模一樣的照片之間滑來滑去，得一直記住上一張長什麼樣子。所以我把它們並排擺在一起，讓你直接比較。", "Handpick Plus 會推薦一張最好的。點「Keep First」就會留下那一張，另外兩張移到 Handpick 的垃圾桶，三張都還留在你的照片圖庫裡。"],
    explore: "認識 Handpick ↗",
    similarAlt: "Handpick 把三張小狗的照片分成一組，並建議保留第一張。",
    undoTitle: "不小心滑錯怎麼辦？",
    undo: ["我希望大家能快速滑完一整趟旅行，不必每滑一次就跳出確認視窗。按下 Undo，上一張照片馬上回來。", "用範例照片試試看：先按 Delete，再按 Undo。"],
    trashTitle: "清空垃圾桶是另一個決定。",
    trash: "Handpick 會列出整批照片和它們佔用的空間。你可以全部復原，或透過 PhotoKit 確認刪除；之後「照片」App 會把原檔留在「最近刪除」裡 30 天。",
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
