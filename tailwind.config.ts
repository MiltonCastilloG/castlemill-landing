import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        canvas: {
          DEFAULT: "#FAF6F0",
          dark: "#0D1612",
        },
        surface: {
          DEFAULT: "#FFFDF9",
          dark: "#14221C",
          tinted: "#EEF4EE",
          tintedDark: "#1A2C24",
        },
        ink: {
          DEFAULT: "#16231C",
          dark: "#F2EFE9",
          muted: "#4A5D52",
          mutedDark: "#9AB0A4",
        },
        torogoz: {
          DEFAULT: "#0B6368",
          soft: "#D7F0F0",
          dark: "#3CC6C4",
          darkSoft: "#123434",
        },
        maquilishuat: {
          DEFAULT: "#BE3663",
          soft: "#FCE4EC",
          dark: "#F0729B",
          darkSoft: "#3B1826",
        },
        volcano: {
          DEFAULT: "#BD3E1E",
          soft: "#FDE8E1",
          dark: "#F27A54",
          darkSoft: "#3D1D14",
        },
        canopy: {
          DEFAULT: "#1D6B48",
          soft: "#E0F2E8",
          dark: "#3FA876",
          darkSoft: "#143124",
        },
        secondary: {
          border: "#D5DFD6",
          borderDark: "#243A30",
        },
      },
    },
  },
  plugins: [],
};

export default config;
