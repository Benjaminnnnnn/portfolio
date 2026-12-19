"use client";

import Image from "next/image";
import { useState } from "react";
import { withBasePath } from "@/lib/base-path";
import styles from "./Handpick.module.css";

export function HandpickReview() {
  const [choice, setChoice] = useState<"Delete" | "Keep" | null>(null);

  return (
    <div className={styles.demo} data-reviewed={!!choice}>
      <div className={styles.label}>Demo library <span>3 sample photos</span></div>
      <div className={styles.deck}>
        {["latte-art", "golden-puppy", "cinque-terre"].map(name => (
          <Image key={name} src={withBasePath(`/project-media/specimens/handpick-${name}.webp`)}
            width={308} height={397} alt="" />
        ))}
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={() => setChoice(choice ? null : "Delete")}>{choice ? "Undo" : "Delete"}</button>
        {!choice && <button type="button" onClick={() => setChoice("Keep")}>Keep</button>}
      </div>
      <p role="status">{choice === "Delete" ? "In Trash, still in Photos" : choice === "Keep" ? "Kept in your library" : "Try sorting the coastal photo"}</p>
    </div>
  );
}
