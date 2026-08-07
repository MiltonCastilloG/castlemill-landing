"use client";

import { getTetrisEmbedUrl } from "../../config/tetris";

export function Tetris() {
  const src = getTetrisEmbedUrl();

  return (
    <main className="flex w-full flex-1 flex-col">
      <iframe src={src} title="Tetris" allow="autoplay" className="block w-full flex-1 border-0" />
    </main>
  );
}
