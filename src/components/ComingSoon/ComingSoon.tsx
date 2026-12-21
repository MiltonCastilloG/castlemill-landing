"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useTranslations } from "../../features/translation";
import { TorogozIllustration } from "../Torogoz";
import { comingSoonTranslations } from "./translations";

type PlacementKind = "castle" | "maquilishuat" | "fuego";

type Placement = {
  id: number;
  x: number;
  y: number;
  kind: PlacementKind;
  scale: number;
};

const INITIAL_PLACEMENTS: Placement[] = [
  { id: 1, x: 24, y: 72, kind: "maquilishuat", scale: 1 },
  { id: 2, x: 50, y: 66, kind: "castle", scale: 1.15 },
  { id: 3, x: 76, y: 71, kind: "fuego", scale: 1 },
];

const KINDS: PlacementKind[] = ["castle", "maquilishuat", "fuego"];

export function ComingSoon() {
  const { t } = useTranslations(comingSoonTranslations);
  const [placements, setPlacements] = useState<Placement[]>(INITIAL_PLACEMENTS);
  const nextIdRef = useRef(4);
  const canvasRef = useRef<HTMLDivElement | null>(null);

  function addPlacement(xPercent: number, yPercent: number) {
    const id = nextIdRef.current++;
    const clampedX = Math.max(8, Math.min(92, xPercent));
    const clampedY = Math.max(46, Math.min(86, yPercent));
    const kind = KINDS[id % KINDS.length];
    const scale = 0.85 + ((id * 17) % 4) * 0.12;

    setPlacements((prev) => [...prev.slice(-24), { id, x: clampedX, y: clampedY, kind, scale }]);
  }

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const el = canvasRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    addPlacement(x, y);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const idx = nextIdRef.current;
      addPlacement(18 + ((idx * 19) % 66), 56 + ((idx * 13) % 24));
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-3">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl dark:text-ink-dark">
          {t("comingSoon")}
        </h1>
        <p className="text-lg font-medium text-maquilishuat dark:text-maquilishuat-dark">
          {t("tagline")}
        </p>
        <p className="text-sm text-ink-muted dark:text-ink-mutedDark">{t("builderHint")}</p>
      </div>

      <div className="mt-6">
        <div
          ref={canvasRef}
          role="button"
          tabIndex={0}
          aria-label={t("canvasAriaLabel")}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          className="focus-ring relative h-72 w-full cursor-crosshair select-none overflow-hidden rounded-3xl border border-secondary-border bg-gradient-to-b from-torogoz-soft/65 via-canvas to-volcano-soft/75 sm:h-80 dark:border-secondary-borderDark dark:from-torogoz-darkSoft/75 dark:via-surface-dark dark:to-volcano-darkSoft/55"
        >
          {/* Distant Torogoz gliding overhead */}
          <div aria-hidden="true" className="pointer-events-none absolute right-8 top-5 opacity-75">
            <TorogozIllustration variant="mark" className="h-14 w-14" />
          </div>

          {/* Volcanic ridge & Pacific horizon */}
          <svg
            viewBox="0 0 800 320"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M0 220 L140 130 C156 120, 174 120, 190 130 L320 218 L470 148 C488 140, 504 140, 520 150 L660 220 L800 184 L800 320 L0 320 Z"
              className="fill-canopy/25 dark:fill-canopy-dark/20"
            />
            <path
              d="M0 245 C180 216, 360 248, 540 228 C660 214, 740 224, 800 232 L800 320 L0 320 Z"
              className="fill-canopy/70 dark:fill-canopy-dark/45"
            />
            <path
              d="M0 284 C200 272, 420 296, 620 278 C710 270, 765 274, 800 278 L800 320 L0 320 Z"
              className="fill-torogoz/45 dark:fill-torogoz-dark/35"
            />
          </svg>

          {/* Placed castles & tropical trees */}
          {placements.map((item) => (
            <div
              key={item.id}
              aria-hidden="true"
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                transform: `translate(-50%, -85%) scale(${item.scale})`,
              }}
              className="pointer-events-none absolute transition-transform duration-200"
            >
              {item.kind === "castle" ? (
                <svg width="40" height="44" viewBox="0 0 40 44" fill="none">
                  <rect
                    x="8"
                    y="16"
                    width="24"
                    height="26"
                    rx="2"
                    className="fill-surface stroke-ink dark:fill-surface-dark dark:stroke-ink-dark"
                    strokeWidth="2"
                  />
                  <path
                    d="M8 16 V10 H13 V14 H17 V10 H23 V14 H27 V10 H32 V16"
                    className="fill-surface stroke-ink dark:fill-surface-dark dark:stroke-ink-dark"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 42 V30 C16 27.5 24 27.5 24 30 V42"
                    className="fill-torogoz dark:fill-torogoz-dark"
                  />
                  <path
                    d="M20 10 V3 L28 6 L20 9"
                    className="fill-maquilishuat dark:fill-maquilishuat-dark"
                  />
                </svg>
              ) : (
                <svg width="36" height="42" viewBox="0 0 36 42" fill="none">
                  <path
                    d="M18 40 V22"
                    className="stroke-ink dark:stroke-ink-dark"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="18"
                    cy="15"
                    r="10"
                    className={
                      item.kind === "maquilishuat"
                        ? "fill-maquilishuat dark:fill-maquilishuat-dark"
                        : "fill-volcano dark:fill-volcano-dark"
                    }
                  />
                  <circle
                    cx="11"
                    cy="19"
                    r="6.5"
                    className={
                      item.kind === "maquilishuat"
                        ? "fill-maquilishuat/85 dark:fill-maquilishuat-dark/85"
                        : "fill-volcano/85 dark:fill-volcano-dark/85"
                    }
                  />
                  <circle
                    cx="25"
                    cy="19"
                    r="6.5"
                    className={
                      item.kind === "maquilishuat"
                        ? "fill-maquilishuat/85 dark:fill-maquilishuat-dark/85"
                        : "fill-volcano/85 dark:fill-volcano-dark/85"
                    }
                  />
                </svg>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-sm text-ink-muted dark:text-ink-mutedDark">
            <span>
              {t("builtCount")}{" "}
              <strong className="font-semibold text-ink dark:text-ink-dark">
                {placements.length}
              </strong>
            </span>
            {placements.length > 0 ? (
              <button
                type="button"
                onClick={() => setPlacements([])}
                className="focus-ring rounded-full border border-secondary-border px-3 py-1 text-xs font-semibold text-ink-muted transition-colors hover:border-maquilishuat hover:text-maquilishuat dark:border-secondary-borderDark dark:text-ink-mutedDark dark:hover:border-maquilishuat-dark dark:hover:text-maquilishuat-dark"
              >
                {t("clearCanvas")}
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="focus-ring rounded-full border border-secondary-border bg-surface px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-torogoz dark:border-secondary-borderDark dark:bg-surface-dark dark:text-ink-dark dark:hover:border-torogoz-dark"
            >
              {t("backHome")}
            </Link>
            <Link
              href="/tetris"
              className="focus-ring rounded-full bg-volcano px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-maquilishuat dark:bg-volcano-dark dark:text-canvas-dark dark:hover:bg-maquilishuat-dark"
            >
              {t("playTetris")}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
