import Image from "next/image";
import { portfolioProjects } from "@/data/portfolio-projects";
import { withBasePath } from "@/lib/base-path";
import { HandpickReview } from "./HandpickReview";
import styles from "./Handpick.module.css";

const screens = [
  ["organize", "Start with a trip", "Handpick groups photos from Vernazza and Kyoto by trip"],
  ["review", "Review one photo", "A coastal photo with Undo, Keep, Delete and album shortcuts"],
  ["albums", "File it in an album", "Personal photo albums with custom cover photos"],
];

export function HandpickStudy() {
  const project = portfolioProjects.handpick;
  return (
    <div className={styles.study}>
      <div className={styles.phones} role="region" aria-label="Handpick screenshots">
        {screens.map(([name, caption, alt]) => (
          <figure key={name}>
            <Image src={withBasePath(`/project-media/handpick/${name}.webp`)} width={708} height={1380} alt={alt} loading="eager" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <section className={styles.row}>
        <div>
          <h2>Which of these three would you keep?</h2>
          <p>Swiping through nearly identical shots meant remembering the last one. I put the takes side by side so you can compare them directly.</p>
          <p>Handpick Plus suggests a favorite. Tap Keep First to save that shot and move the other two to Handpick’s Trash. All three stay in your photo library.</p>
          <a href="https://handpick-dco.pages.dev/" target="_blank" rel="noreferrer">Explore Handpick ↗</a>
        </div>
        <Image className={styles.similar} src={withBasePath("/project-media/handpick/similar.webp")} width={720} height={1015} alt="Handpick groups three portraits of a puppy and suggests the first one to keep." />
      </section>
      <section className={styles.row}>
        <HandpickReview />
        <div>
          <h2>What if you swipe by mistake?</h2>
          <p>I wanted people to move quickly through a trip without a confirmation after every swipe. Undo brings the last photo straight back.</p>
          <p>Try Delete, then Undo with the sample photo.</p>
        </div>
      </section>
      <section className={styles.row}>
        <div>
          <h2>Emptying Trash is a separate decision.</h2>
          <p>Handpick shows the whole batch and how much space it takes up. You can recover everything or confirm the deletion through PhotoKit. Photos then keeps the originals in Recently Deleted for 30 days.</p>
          <a href={project.sourceUrl} target="_blank" rel="noreferrer">View on GitHub ↗</a>
        </div>
        <Image className={styles.trash} src={withBasePath("/project-media/handpick/trash.webp")} width={708} height={1380} alt="Handpick Trash with 12 photos and options to delete or recover all" />
      </section>
    </div>
  );
}
