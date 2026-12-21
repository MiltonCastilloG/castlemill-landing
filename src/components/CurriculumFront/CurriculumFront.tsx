"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "../../features/translation";
import { TorogozIllustration } from "../Torogoz";
import { ExperienceSection, type ExperienceItem } from "./Experience";
import { TechnicalSkillsSection, type SkillItem } from "./TechnicalSkills";
import {
  curriculumFrontTranslations,
  educationItems,
  languageItems,
  socialLinks,
  type CurriculumFrontKey,
  type EducationItem,
  type LanguageItem,
} from "./data";
import { CurriculumArticleCard, CurriculumInsetCard } from "./CurriculumArticle";

export const curriculumExperienceItems: ExperienceItem[] = [
  {
    titleKey: "role1Title",
    companyKey: "role1Company",
    dateKey: "role1Date",
    bulletKeys: ["role1Bullet1", "role1Bullet2", "role1Bullet3", "role1Bullet4"],
    tags: ["Node.js", "AWS", "Terraform", "Docker", "MongoDB", "CI/CD"],
  },
  {
    titleKey: "role2Title",
    companyKey: "role2Company",
    dateKey: "role2Date",
    bulletKeys: ["role2Bullet1", "role2Bullet2", "role2Bullet3", "role2Bullet4", "role2Bullet5"],
    tags: ["Node.js", "TypeScript", "React", "Elasticsearch", "Microservices", "CMS"],
  },
  {
    titleKey: "role3Title",
    companyKey: "role3Company",
    dateKey: "role3Date",
    bulletKeys: ["role3Bullet1", "role3Bullet2", "role3Bullet3", "role3Bullet4"],
    tags: ["Full Stack", "Automation"],
  },
];

export const curriculumSkillItems: SkillItem[] = [
  {
    labelKey: "skillsLanguagesLabel",
    valueKey: "skillsLanguagesValue",
  },
  {
    labelKey: "skillsFrontendLabel",
    valueKey: "skillsFrontendValue",
  },
  {
    labelKey: "skillsBackendLabel",
    valueKey: "skillsBackendValue",
  },
  {
    labelKey: "skillsDatabasesLabel",
    valueKey: "skillsDatabasesValue",
  },
  {
    labelKey: "skillsCloudLabel",
    valueKey: "skillsCloudValue",
  },
  {
    labelKey: "skillsMethodologiesLabel",
    valueKey: "skillsMethodologiesValue",
  },
  {
    labelKey: "skillsToolsLabel",
    valueKey: "skillsToolsValue",
  },
];

const INTERACTIVE_STACK_TAGS = [
  "Node.js",
  "TypeScript",
  "React",
  "AWS",
  "Terraform",
  "Docker",
  "MongoDB",
  "Elasticsearch",
  "Microservices",
  "CMS",
];

export function CurriculumFront() {
  const { t } = useTranslations(curriculumFrontTranslations);
  const [activeTech, setActiveTech] = useState<string | null>(null);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="relative overflow-hidden rounded-3xl border border-secondary-border/90 bg-surface p-6 sm:p-8 dark:border-secondary-borderDark/90 dark:bg-surface-dark">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 opacity-10 dark:opacity-15"
        >
          <TorogozIllustration variant="full" className="h-44 w-44" />
        </div>

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl dark:text-ink-dark">
              {t("fullName")}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-ink-muted dark:text-ink-mutedDark">
              {t("locationLine")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <h2 className="sr-only">{t("personalInfoTitle")}</h2>
            <span className="rounded-full bg-surface-tinted px-3 py-1 text-xs font-medium text-ink-muted dark:bg-surface-tintedDark dark:text-ink-mutedDark">
              {t("nationalityLine")}
            </span>
            {socialLinks.map((social) => (
              <Link
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center rounded-full bg-torogoz px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-canopy dark:bg-torogoz-dark dark:text-canvas-dark dark:hover:bg-canopy-dark"
              >
                {social.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Interactive tech-stack explorer */}
        <div className="relative mt-6 border-t border-secondary-border/80 pt-5 dark:border-secondary-borderDark/80">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-ink-muted dark:text-ink-mutedDark">
              {t("stackFilterHint")}
            </p>
            {activeTech ? (
              <button
                type="button"
                onClick={() => setActiveTech(null)}
                className="focus-ring rounded-full px-2.5 py-0.5 text-xs font-semibold text-maquilishuat hover:underline dark:text-maquilishuat-dark"
              >
                {t("clearFilter")}
              </button>
            ) : null}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {INTERACTIVE_STACK_TAGS.map((tech) => {
              const selected = activeTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveTech(selected ? null : tech)}
                  className={`focus-ring rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    selected
                      ? "border-maquilishuat bg-maquilishuat text-white dark:border-maquilishuat-dark dark:bg-maquilishuat-dark dark:text-canvas-dark"
                      : "border-secondary-border bg-canvas text-ink-muted hover:border-torogoz hover:text-ink dark:border-secondary-borderDark dark:bg-canvas-dark dark:text-ink-mutedDark dark:hover:border-torogoz-dark dark:hover:text-ink-dark"
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="space-y-8 lg:col-span-8">
          <CurriculumArticleCard>
            <h2 className="font-display text-xl font-bold text-ink dark:text-ink-dark">
              {t("summaryTitle")}
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-muted sm:text-[15px] dark:text-ink-mutedDark">
              {t("summaryText")}
            </p>
          </CurriculumArticleCard>

          <ExperienceSection
            title={t("experienceTitle")}
            t={t}
            items={curriculumExperienceItems}
            activeTech={activeTech}
          />
        </section>

        <aside className="space-y-8 lg:col-span-4">
          <TechnicalSkillsSection
            title={t("technicalSkillsTitle")}
            t={t}
            items={curriculumSkillItems}
          />

          <CurriculumArticleCard>
            <h2 className="font-display text-xl font-bold text-ink dark:text-ink-dark">
              {t("languagesTitle")}
            </h2>
            <dl className="mt-4 text-sm">
              {languageItems.map((language: LanguageItem) => (
                <CurriculumInsetCard key={language.nameKey}>
                  <dt className="font-semibold text-ink dark:text-ink-dark">
                    {t(language.nameKey)}
                  </dt>
                  <dd className="mt-1 text-ink-muted dark:text-ink-mutedDark">
                    {t(language.levelKey)}
                  </dd>
                </CurriculumInsetCard>
              ))}
            </dl>
          </CurriculumArticleCard>

          <CurriculumArticleCard>
            <h2 className="font-display text-xl font-bold text-ink dark:text-ink-dark">
              {t("educationTitle")}
            </h2>
            <div className="mt-4">
              {educationItems.map((education: EducationItem) => (
                <CurriculumInsetCard key={education.degreeKey} as="article">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-semibold text-ink dark:text-ink-dark">
                      {t(education.degreeKey)}
                    </h3>
                    <p className="text-xs font-medium text-torogoz dark:text-torogoz-dark">
                      {t(education.dateKey)}
                    </p>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-muted dark:text-ink-mutedDark">
                    {education.bulletKeys.map((bulletKey: CurriculumFrontKey) => (
                      <li key={bulletKey}>{t(bulletKey)}</li>
                    ))}
                  </ul>
                </CurriculumInsetCard>
              ))}
            </div>
          </CurriculumArticleCard>
        </aside>
      </div>
    </main>
  );
}
