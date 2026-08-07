// The tetris-clone-frp microservice's documented embed contract: appending
// `?embed=1` to its origin renders the game with transparent chrome so it can
// be embedded in an arbitrary host page (see that project's
// `public/embed-host-example.html`).
const EMBED_QUERY_PARAM = "embed=1";

export const DEFAULT_TETRIS_ORIGIN = "http://localhost:8587";

function normalizeOrigin(origin: string): string {
  return origin.trim().replace(/\/+$/, "");
}

export function getTetrisOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_TETRIS_ORIGIN;
  const origin = configured && configured.trim() !== "" ? configured : DEFAULT_TETRIS_ORIGIN;
  return normalizeOrigin(origin);
}

export function getTetrisEmbedUrl(): string {
  return `${getTetrisOrigin()}/?${EMBED_QUERY_PARAM}`;
}
