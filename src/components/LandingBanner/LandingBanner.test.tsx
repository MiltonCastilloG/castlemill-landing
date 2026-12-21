import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { LandingBanner } from "./LandingBanner";
import { resetTranslationMocks } from "../../test/mocks/translation";

vi.mock("../../features/translation", async () => {
  const mocks = await import("../../test/mocks/translation");
  return {
    useTranslations: mocks.useTranslationsMock,
  };
});

describe("LandingBanner", () => {
  beforeEach(() => {
    resetTranslationMocks({
      dictionary: {
        heroTitle: "CastleMill",
        heroSubtitle: "Milton Andrés Castillo García",
        heroBio:
          "Software engineer crafting resilient backend architecture and full-stack web apps — alongside playful games and experiments; living in Spain, born in El Salvador.",
        sceneAriaLabel: "Interactive Torogoz illustration",
        curriculum: "Curriculum",
        curriculumDesc: "Backend architecture",
        playTetris: "Play Tetris",
        playTetrisDesc: "Playable Tetris",
        gallery: "Gallery",
        galleryDesc: "Visual experiments",
      },
    });
  });

  it("renders hero copy, Torogoz scene, and destination links", () => {
    render(<LandingBanner />);

    expect(screen.getByRole("heading", { name: "CastleMill" })).toBeInTheDocument();
    expect(screen.getByText("Milton Andrés Castillo García")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Interactive Torogoz illustration" }),
    ).toBeInTheDocument();

    const curriculumLinks = screen.getAllByRole("link", { name: /Curriculum/i });
    expect(curriculumLinks[0]).toHaveAttribute("href", "/curriculum");

    const tetrisLinks = screen.getAllByRole("link", { name: /Play Tetris/i });
    expect(tetrisLinks[0]).toHaveAttribute("href", "/tetris");

    expect(screen.getByRole("link", { name: /Gallery/i })).toHaveAttribute("href", "/coming-soon");
  });

  it("triggers maquilishuat petal bursts on click and Enter key", () => {
    render(<LandingBanner />);

    const scene = screen.getByRole("button", { name: "Interactive Torogoz illustration" });
    expect(screen.queryByText("1×")).not.toBeInTheDocument();

    fireEvent.click(scene);
    expect(screen.getByText("1×")).toBeInTheDocument();

    fireEvent.keyDown(scene, { key: "Enter" });
    expect(screen.getByText("2×")).toBeInTheDocument();
  });
});
