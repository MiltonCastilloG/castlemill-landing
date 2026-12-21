"use client";

import { useLanguage, useTranslations } from "../../features/translation";
import { useTheme } from "../../features/theme";
import { headerTranslations } from "./translations";

export function PreferencesControls() {
  const { language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { t } = useTranslations(headerTranslations);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div
        className="inline-flex items-center rounded-full border border-secondary-border bg-surface/90 p-0.5 dark:border-secondary-borderDark dark:bg-surface-dark/90"
        role="group"
        aria-label={t("languageLabel")}
      >
        <button
          type="button"
          onClick={() => setLanguage("es")}
          className={`focus-ring rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
            language === "es"
              ? "bg-torogoz text-white dark:bg-torogoz-dark dark:text-canvas-dark"
              : "text-ink-muted hover:text-ink dark:text-ink-mutedDark dark:hover:text-ink-dark"
          }`}
          aria-pressed={language === "es"}
        >
          ES
        </button>
        <button
          type="button"
          onClick={() => setLanguage("en")}
          className={`focus-ring rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
            language === "en"
              ? "bg-torogoz text-white dark:bg-torogoz-dark dark:text-canvas-dark"
              : "text-ink-muted hover:text-ink dark:text-ink-mutedDark dark:hover:text-ink-dark"
          }`}
          aria-pressed={language === "en"}
        >
          EN
        </button>
      </div>

      <div
        className="inline-flex items-center rounded-full border border-secondary-border bg-surface/90 p-0.5 dark:border-secondary-borderDark dark:bg-surface-dark/90"
        role="group"
        aria-label={t("themeLabel")}
      >
        <button
          type="button"
          onClick={() => setTheme("light")}
          className={`focus-ring rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
            theme === "light"
              ? "bg-maquilishuat text-white dark:bg-maquilishuat-dark dark:text-canvas-dark"
              : "text-ink-muted hover:text-ink dark:text-ink-mutedDark dark:hover:text-ink-dark"
          }`}
          aria-pressed={theme === "light"}
        >
          {t("lightTheme")}
        </button>
        <button
          type="button"
          onClick={() => setTheme("dark")}
          className={`focus-ring rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
            theme === "dark"
              ? "bg-maquilishuat text-white dark:bg-maquilishuat-dark dark:text-canvas-dark"
              : "text-ink-muted hover:text-ink dark:text-ink-mutedDark dark:hover:text-ink-dark"
          }`}
          aria-pressed={theme === "dark"}
        >
          {t("darkTheme")}
        </button>
      </div>
    </div>
  );
}
