import React from "react";
import { render, screen } from "@testing-library/react";
import { Tetris } from "./Tetris";

describe("Tetris", () => {
  const originalOrigin = process.env.NEXT_PUBLIC_TETRIS_ORIGIN;

  afterEach(() => {
    process.env.NEXT_PUBLIC_TETRIS_ORIGIN = originalOrigin;
  });

  it("embeds the bundled static Tetris app by default with the embed query param", () => {
    delete process.env.NEXT_PUBLIC_TETRIS_ORIGIN;

    render(<Tetris />);

    expect(screen.getByTitle("Tetris")).toHaveAttribute("src", "/tetris-app/index.html?embed=1");
  });

  it("builds the iframe src from a configured origin", () => {
    process.env.NEXT_PUBLIC_TETRIS_ORIGIN = "https://tetris.example.com";

    render(<Tetris />);

    expect(screen.getByTitle("Tetris")).toHaveAttribute(
      "src",
      "https://tetris.example.com/?embed=1",
    );
  });

  it("normalizes a configured origin with a trailing slash", () => {
    process.env.NEXT_PUBLIC_TETRIS_ORIGIN = "https://tetris.example.com/";

    render(<Tetris />);

    expect(screen.getByTitle("Tetris")).toHaveAttribute(
      "src",
      "https://tetris.example.com/?embed=1",
    );
  });
});
