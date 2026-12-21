"use client";

import Link from "next/link";
import {
  HOME_URL,
  NavigationData,
  navigationTranslations,
  type NavId,
} from "../../config/navigation";
import { useTranslations } from "../../features/translation";
import { TropicalScene } from "./TropicalScene";
import { landingBannerTranslations } from "./data";

const DESTINATION_ACCENTS: Record<Exclude<NavId, "home">, { bar: string; descKey: string }> = {
  curriculum: {
    bar: "bg-torogoz dark:bg-torogoz-dark",
    descKey: "curriculumDesc",
  },
  playTetris: {
    bar: "bg-volcano dark:bg-volcano-dark",
    descKey: "playTetrisDesc",
  },
  gallery: {
    bar: "bg-maquilishuat dark:bg-maquilishuat-dark",
    descKey: "galleryDesc",
  },
};

export function LandingBanner() {
  const { t } = useTranslations(landingBannerTranslations);
  const { t: tNav } = useTranslations(navigationTranslations);
  const destinations = NavigationData.filter((item) => item.url !== HOME_URL) as Array<{
    id: Exclude<NavId, "home">;
    url: string;
  }>;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="space-y-2">
            <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl dark:text-ink-dark">
              {t("heroTitle")}
            </h1>
            <p className="font-display text-xl font-semibold text-torogoz sm:text-2xl dark:text-torogoz-dark">
              {t("heroSubtitle")}
            </p>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg dark:text-ink-mutedDark">
            {t("heroBio")}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/curriculum"
              className="focus-ring inline-flex items-center rounded-full bg-torogoz px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-canopy dark:bg-torogoz-dark dark:text-canvas-dark dark:hover:bg-canopy-dark"
            >
              {tNav("curriculum")}
            </Link>
            <Link
              href="/tetris"
              className="focus-ring inline-flex items-center rounded-full border border-volcano/50 bg-volcano-soft/70 px-6 py-2.5 text-sm font-semibold text-volcano transition-colors hover:border-volcano hover:bg-volcano hover:text-white dark:border-volcano-dark/50 dark:bg-volcano-darkSoft/70 dark:text-volcano-dark dark:hover:bg-volcano-dark dark:hover:text-canvas-dark"
            >
              {tNav("playTetris")}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <TropicalScene ariaLabel={t("sceneAriaLabel")} />
        </div>
      </section>

      <section className="mt-14 border-t border-secondary-border pt-8 dark:border-secondary-borderDark">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {destinations.map((item) => {
            const accent = DESTINATION_ACCENTS[item.id];
            return (
              <Link
                key={item.id}
                href={item.url}
                className="focus-ring group flex flex-col justify-between rounded-2xl border border-secondary-border/80 bg-surface/85 p-5 transition-colors hover:border-ink/30 hover:bg-surface dark:border-secondary-borderDark/80 dark:bg-surface-dark/80 dark:hover:border-ink-dark/30 dark:hover:bg-surface-dark"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className={`mb-3 block h-1 w-10 rounded-full transition-all duration-300 group-hover:w-16 ${accent.bar}`}
                  />
                  <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark">
                    {tNav(item.id)}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted dark:text-ink-mutedDark">
                    {t(accent.descKey)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
