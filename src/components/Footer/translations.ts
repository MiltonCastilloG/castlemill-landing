import type { TranslationObj } from "../../features/translation";

export const footerTranslations: TranslationObj = {
  copyright: {
    en: "© 2026 Milton Andrés Castillo García",
    es: "© 2026 Milton Andrés Castillo García",
  },
};

export type FooterTranslationKey = keyof typeof footerTranslations;
