import type { TranslationObj } from "../../features/translation";

export const comingSoonTranslations: TranslationObj = {
  comingSoon: {
    en: "Coming soon...",
    es: "Próximamente...",
  },
  tagline: {
    en: "Elves building thousands of castles...",
    es: "Elfos construyendo miles de castillos...",
  },
  builderHint: {
    en: "Click anywhere on the volcanic ridge to help them place a castle or blooming tree.",
    es: "Haz clic en la ladera volcánica para ayudarles a levantar un castillo o un árbol en flor.",
  },
  canvasAriaLabel: {
    en: "Interactive tropical horizon canvas. Click or press Enter to build a castle or tree.",
    es: "Lienzo interactivo de horizonte tropical. Haz clic o presiona Enter para construir un castillo o árbol.",
  },
  builtCount: {
    en: "Built so far:",
    es: "Construidos:",
  },
  clearCanvas: {
    en: "Clear ridge",
    es: "Limpiar ladera",
  },
  backHome: {
    en: "Back to home",
    es: "Volver al inicio",
  },
  playTetris: {
    en: "Play Tetris",
    es: "Jugar Tetris",
  },
};

export type ComingSoonKey = keyof typeof comingSoonTranslations;
