"use client";

import { useLocale } from "../../site/LocaleProvider";

type LoadingScreenProps = {
  progress: number;
  leaving: boolean;
};

export function LoadingScreen({ progress, leaving }: LoadingScreenProps) {
  const { t } = useLocale();
  return (
    <div
      className={`loading-overlay${leaving ? " is-leaving" : ""}`}
      aria-label={`${t.loading} ${progress}%`}
    >
      <div className="loading-rail">
        <div className="loading-progress" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
