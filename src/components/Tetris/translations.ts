import type { TranslationObj } from "../../features/translation";

export const tetrisTranslations: TranslationObj = {
  title: {
    en: "Tetris FRP",
    es: "Tetris FRP",
  },
  controlsHint: {
    en: "← → ↑ ↓ / Space",
    es: "← → ↑ ↓ / Espacio",
  },
  backHome: {
    en: "Back to home",
    es: "Volver al inicio",
  },
};

export type TetrisTranslationKey = keyof typeof tetrisTranslations;
