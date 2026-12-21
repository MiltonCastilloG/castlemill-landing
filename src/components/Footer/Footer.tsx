"use client";

import { useTranslations } from "../../features/translation";
import { PreferencesControls } from "../Header/PreferencesControls";
import { footerTranslations } from "./translations";

export function Footer() {
  const { t } = useTranslations(footerTranslations);

  return (
    <footer className="w-full border-t border-secondary-border/80 bg-surface/70 px-4 py-5 dark:border-secondary-borderDark/80 dark:bg-surface-dark/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-3 sm:px-2">
        <div className="flex items-center justify-center sm:hidden">
          <PreferencesControls />
        </div>
        <p className="text-center text-xs text-ink-muted dark:text-ink-mutedDark">
          {t("copyright")}
        </p>
      </div>
    </footer>
  );
}
