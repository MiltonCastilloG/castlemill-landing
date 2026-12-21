"use client";

import Link from "next/link";
import { getTetrisEmbedUrl } from "../../config/tetris";
import { useTranslations } from "../../features/translation";
import { tetrisTranslations } from "./translations";

export function Tetris() {
  const src = getTetrisEmbedUrl();
  const { t } = useTranslations(tetrisTranslations);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-5 sm:px-6 lg:px-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-volcano dark:bg-volcano-dark"
          />
          <h1 className="font-display text-lg font-bold text-ink dark:text-ink-dark">
            {t("title")}
          </h1>
          <span className="hidden text-xs text-ink-muted sm:inline dark:text-ink-mutedDark">
            {t("controlsHint")}
          </span>
        </div>
        <Link
          href="/"
          className="focus-ring rounded-full border border-secondary-border bg-surface px-3.5 py-1 text-xs font-semibold text-ink-muted transition-colors hover:border-torogoz hover:text-ink dark:border-secondary-borderDark dark:bg-surface-dark dark:text-ink-mutedDark dark:hover:border-torogoz-dark dark:hover:text-ink-dark"
        >
          {t("backHome")}
        </Link>
      </div>

      <div className="flex min-h-[70vh] flex-1 overflow-hidden rounded-2xl border border-secondary-border bg-surface shadow-sm dark:border-secondary-borderDark dark:bg-surface-dark">
        <iframe
          src={src}
          title="Tetris"
          allow="autoplay"
          className="block w-full flex-1 border-0"
        />
      </div>
    </main>
  );
}
