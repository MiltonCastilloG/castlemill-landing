import type { ReactNode } from "react";

const panelClassName =
  "rounded-2xl border border-secondary-border/80 bg-surface/90 p-6 dark:border-secondary-borderDark/80 dark:bg-surface-dark/85";

const insetClassName =
  "border-b border-secondary-border/70 py-3 last:border-b-0 last:pb-0 first:pt-0 dark:border-secondary-borderDark/70";

function mergeClassNames(base: string, extra?: string) {
  return extra ? `${base} ${extra}` : base;
}

type CurriculumArticleCardProps = {
  children: ReactNode;
  className?: string;
};

export function CurriculumArticleCard({ children, className }: CurriculumArticleCardProps) {
  return <article className={mergeClassNames(panelClassName, className)}>{children}</article>;
}

type CurriculumInsetCardProps = {
  as?: "div" | "article";
  children: ReactNode;
  className?: string;
};

export function CurriculumInsetCard({ as = "div", children, className }: CurriculumInsetCardProps) {
  const merged = mergeClassNames(insetClassName, className);
  if (as === "article") {
    return <article className={merged}>{children}</article>;
  }
  return <div className={merged}>{children}</div>;
}
