// The tetris-clone-frp embed contract: appending `?embed=1` signals embedded
// rendering. By default we serve the static bundle synced into
// `public/tetris-app/` via `npm run update-tetris`. Setting
// `NEXT_PUBLIC_TETRIS_ORIGIN` overrides this to point at an external origin.
const EMBED_QUERY_PARAM = "embed=1";

export const DEFAULT_TETRIS_EMBED_PATH = "/tetris-app/index.html";

function normalizeOrigin(origin: string): string {
  return origin.trim().replace(/\/+$/, "");
}

export function getTetrisOrigin(): string | null {
  const configured = process.env.NEXT_PUBLIC_TETRIS_ORIGIN;
  if (!configured || configured.trim() === "") {
    return null;
  }
  return normalizeOrigin(configured);
}

export function getTetrisEmbedUrl(): string {
  const origin = getTetrisOrigin();
  if (origin) {
    return `${origin}/?${EMBED_QUERY_PARAM}`;
  }
  return `${DEFAULT_TETRIS_EMBED_PATH}?${EMBED_QUERY_PARAM}`;
}
