import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ComingSoon } from "./ComingSoon";
import { resetTranslationMocks } from "../../test/mocks/translation";

vi.mock("../../features/translation", async () => {
  const mocks = await import("../../test/mocks/translation");
  return {
    useTranslations: mocks.useTranslationsMock,
  };
});

describe("ComingSoon", () => {
  beforeEach(() => {
    resetTranslationMocks({
      dictionary: {
        comingSoon: "Coming soon...",
        tagline: "Elves building thousands of castles...",
        builderHint: "Click anywhere on the volcanic ridge.",
        canvasAriaLabel: "Interactive tropical horizon canvas",
        builtCount: "Built so far:",
        clearCanvas: "Clear ridge",
        backHome: "Back to home",
        playTetris: "Play Tetris",
      },
    });
  });

  it("renders coming soon heading, tagline, and interactive castle builder", () => {
    render(<ComingSoon />);

    expect(screen.getByRole("heading", { name: "Coming soon..." })).toBeInTheDocument();
    expect(screen.getByText("Elves building thousands of castles...")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();

    const canvas = screen.getByRole("button", { name: "Interactive tropical horizon canvas" });
    fireEvent.click(canvas);
    expect(screen.getByText("4")).toBeInTheDocument();

    fireEvent.keyDown(canvas, { key: "Enter" });
    expect(screen.getByText("5")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Clear ridge" }));
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Clear ridge" })).not.toBeInTheDocument();
  });
});
