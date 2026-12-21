"use client";

import { useState } from "react";
import { CurriculumArticleCard } from "../CurriculumArticle";
import { type CurriculumFrontKey } from "../data";

export type ExperienceItem = {
  titleKey: CurriculumFrontKey;
  companyKey: CurriculumFrontKey;
  dateKey: CurriculumFrontKey;
  bulletKeys: CurriculumFrontKey[];
  tags?: string[];
};

type ExperienceSectionProps = {
  title: string;
  t: (key: CurriculumFrontKey) => string;
  items: ExperienceItem[];
  activeTech?: string | null;
};

export function ExperienceSection({ title, t, items, activeTech }: ExperienceSectionProps) {
  const [openExperienceIndices, setOpenExperienceIndices] = useState<Set<number>>(new Set());

  function toggleIndex(index: number) {
    setOpenExperienceIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <CurriculumArticleCard>
      <h2 className="font-display text-xl font-bold text-ink dark:text-ink-dark">{title}</h2>
      <div className="mt-5 space-y-4 border-l-2 border-torogoz/35 pl-5 dark:border-torogoz-dark/35">
        {items.map((experience: ExperienceItem, index: number) => {
          const matchesFilter = activeTech ? Boolean(experience.tags?.includes(activeTech)) : false;
          const isOpen = openExperienceIndices.has(index) || matchesFilter;
          const dimmed = Boolean(activeTech) && !matchesFilter;

          return (
            <article
              key={experience.titleKey}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onClick={() => toggleIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  toggleIndex(index);
                }
              }}
              className={`focus-ring relative cursor-pointer rounded-xl border p-4 transition-all ${
                matchesFilter
                  ? "border-torogoz bg-torogoz-soft/45 dark:border-torogoz-dark dark:bg-torogoz-darkSoft/50"
                  : "border-secondary-border/80 bg-canvas/70 hover:border-torogoz/60 dark:border-secondary-borderDark/80 dark:bg-canvas-dark/55 dark:hover:border-torogoz-dark/60"
              } ${dimmed ? "opacity-50" : "opacity-100"}`}
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[1.68rem] top-5 h-3 w-3 rounded-full border-2 border-surface dark:border-surface-dark ${
                  matchesFilter
                    ? "bg-maquilishuat dark:bg-maquilishuat-dark"
                    : "bg-torogoz dark:bg-torogoz-dark"
                }`}
              />
              <div className="w-full text-left">
                <div className="min-w-0">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">
                      {t(experience.titleKey)}
                    </h3>
                    <p className="text-xs font-medium text-ink-muted dark:text-ink-mutedDark">
                      {t(experience.dateKey)}
                    </p>
                  </div>
                  <p className="mt-1 text-sm font-medium text-torogoz dark:text-torogoz-dark">
                    {t(experience.companyKey)}
                  </p>
                </div>

                {experience.tags && experience.tags.length > 0 ? (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {experience.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          activeTech === tag
                            ? "bg-maquilishuat text-white dark:bg-maquilishuat-dark dark:text-canvas-dark"
                            : "bg-surface-tinted text-ink-muted dark:bg-surface-tintedDark dark:text-ink-mutedDark"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}

                {isOpen ? null : (
                  <div className="mt-2 flex justify-center">
                    <svg
                      focusable="false"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="mt-0.5 h-4 w-4 shrink-0 fill-current text-ink-muted transition-transform duration-200 dark:text-ink-mutedDark"
                    >
                      <path d="M5.41 7.59L4 9l8 8 8-8-1.41-1.41L12 14.17" />
                    </svg>
                  </div>
                )}
              </div>
              {isOpen ? (
                <>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-muted dark:text-ink-mutedDark">
                    {experience.bulletKeys.map((bulletKey: CurriculumFrontKey) => (
                      <li key={bulletKey}>{t(bulletKey)}</li>
                    ))}
                  </ul>
                  <div className="mt-2 flex justify-center">
                    <svg
                      focusable="false"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="mt-0.5 h-4 w-4 shrink-0 rotate-180 fill-current text-ink-muted transition-transform duration-200 dark:text-ink-mutedDark"
                    >
                      <path d="M5.41 7.59L4 9l8 8 8-8-1.41-1.41L12 14.17" />
                    </svg>
                  </div>
                </>
              ) : null}
            </article>
          );
        })}
      </div>
    </CurriculumArticleCard>
  );
}
