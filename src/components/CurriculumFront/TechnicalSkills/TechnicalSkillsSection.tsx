"use client";

import { CurriculumArticleCard, CurriculumInsetCard } from "../CurriculumArticle";
import { type CurriculumFrontKey } from "../data";

export type SkillItem = {
  labelKey: CurriculumFrontKey;
  valueKey: CurriculumFrontKey;
};

type TechnicalSkillsSectionProps = {
  title: string;
  t: (key: CurriculumFrontKey) => string;
  items: SkillItem[];
};

export function TechnicalSkillsSection({ title, t, items }: TechnicalSkillsSectionProps) {
  return (
    <CurriculumArticleCard>
      <h2 className="font-display text-xl font-bold text-ink dark:text-ink-dark">{title}</h2>
      <dl className="mt-4 text-sm">
        {items.map((skill: SkillItem) => (
          <CurriculumInsetCard key={skill.labelKey}>
            <dt className="font-semibold text-ink dark:text-ink-dark">{t(skill.labelKey)}</dt>
            <dd className="mt-1 leading-relaxed text-ink-muted dark:text-ink-mutedDark">
              {t(skill.valueKey)}
            </dd>
          </CurriculumInsetCard>
        ))}
      </dl>
    </CurriculumArticleCard>
  );
}
