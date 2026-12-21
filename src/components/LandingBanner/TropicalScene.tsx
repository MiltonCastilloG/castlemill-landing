"use client";

import React, { useEffect, useRef, useState } from "react";
import { TorogozIllustration } from "../Torogoz";

type Petal = {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  rot: number;
  colorClass: string;
  size: number;
};

type TropicalSceneProps = {
  ariaLabel: string;
};

const PETAL_COLORS = [
  "bg-maquilishuat dark:bg-maquilishuat-dark",
  "bg-[#DF5B88] dark:bg-[#F58BB0]",
  "bg-[#F08CB0] dark:bg-[#F9B0CA]",
  "bg-maquilishuat/80 dark:bg-maquilishuat-dark/85",
];

export function TropicalScene({ ariaLabel }: TropicalSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [petals, setPetals] = useState<Petal[]>([]);
  const [burstCount, setBurstCount] = useState(0);
  const petalIdRef = useRef(0);
  const timersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  function spawnPetals(originX: number, originY: number) {
    const batch: Petal[] = Array.from({ length: 10 }, (_, idx) => {
      petalIdRef.current += 1;
      const angle = (Math.PI * 2 * idx) / 10 + (idx % 2 === 0 ? 0.25 : -0.2);
      const distance = 44 + (idx % 4) * 20;
      return {
        id: petalIdRef.current,
        x: originX,
        y: originY,
        tx: Math.round(Math.cos(angle) * distance),
        ty: Math.round(Math.sin(angle) * distance + 34),
        rot: (idx % 2 === 0 ? 1 : -1) * (90 + idx * 24),
        colorClass: PETAL_COLORS[idx % PETAL_COLORS.length],
        size: 7 + (idx % 3) * 3,
      };
    });

    setBurstCount((c) => c + 1);
    setPetals((prev) => [...prev.slice(-20), ...batch]);

    const timerId = window.setTimeout(() => {
      const ids = new Set(batch.map((p) => p.id));
      setPetals((prev) => prev.filter((p) => !ids.has(p.id)));
      timersRef.current.delete(timerId);
    }, 1850);
    timersRef.current.add(timerId);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx, y: ny });
  }

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    spawnPetals(x, y);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      spawnPetals(54, 42);
    }
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className="focus-ring group relative aspect-[5/4] w-full cursor-pointer select-none overflow-hidden rounded-[2rem] border border-secondary-border bg-surface shadow-[0_24px_60px_-32px_rgba(22,35,28,0.28)] transition-colors dark:border-secondary-borderDark dark:bg-surface-dark dark:shadow-[0_24px_60px_-32px_rgba(0,0,0,0.65)]"
      >
        {/* Tropical sky gradient (warm Pacific sun in light mode, luminous moonlit horizon in dark mode so the Torogoz pops) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-torogoz-soft/70 via-canvas to-volcano-soft/75 dark:from-[#1B3A40] dark:via-[#263C3B] dark:to-[#4A2B2A]"
        />

        {/* Soft moonlit aura behind the Torogoz in dark mode for crisp feather & tail contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(250, 246, 240, 0.30) 0%, rgba(167, 243, 224, 0.14) 36%, transparent 68%)",
          }}
        />

        {/* Sun / Moon disc */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${tilt.x * -10}px, ${tilt.y * -8}px, 0)`,
          }}
          className="absolute right-10 top-10 h-20 w-20 rounded-full bg-gradient-to-br from-volcano/80 via-maquilishuat/70 to-maquilishuat/30 opacity-85 transition-transform duration-300 ease-out dark:from-volcano-dark/70 dark:via-maquilishuat-dark/60 dark:to-transparent"
        />

        {/* Layered El Salvador volcanic silhouettes, jungle canopy & Pacific coast */}
        <svg
          viewBox="0 0 500 400"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        >
          {/* Distant twin volcanoes (Santa Ana & Izalco silhouette) */}
          <path
            d="M0 295 L88 198 C98 188, 110 188, 120 198 L204 282 L274 224 C284 216, 296 216, 306 225 L398 292 L500 260 L500 400 L0 400 Z"
            className="fill-canopy/25 dark:fill-canopy-dark/20"
          />
          {/* Midground volcanic ridge */}
          <path
            d="M0 326 C70 296, 134 266, 206 254 C244 248, 274 268, 326 286 C390 308, 444 286, 500 278 L500 400 L0 400 Z"
            className="fill-canopy/55 dark:fill-canopy-dark/35"
          />
          {/* Long Pacific beach & turquoise cove curve */}
          <path
            d="M0 344 C118 332, 232 356, 356 340 C414 333, 462 326, 500 328 L500 400 L0 400 Z"
            className="fill-torogoz/40 dark:fill-torogoz-dark/30"
          />
          {/* Foreground dark jungle foliage */}
          <path
            d="M0 368 C94 352, 180 374, 286 364 C372 356, 438 344, 500 356 L500 400 L0 400 Z"
            className="fill-canopy dark:fill-canopy-dark/70"
          />

          {/* Maquilishuat rose & Árbol de Fuego tree canopy blooms */}
          <g className="opacity-90">
            <circle
              cx="64"
              cy="338"
              r="24"
              className="fill-maquilishuat dark:fill-maquilishuat-dark"
            />
            <circle
              cx="88"
              cy="346"
              r="18"
              className="fill-maquilishuat/80 dark:fill-maquilishuat-dark/80"
            />
            <circle cx="42" cy="350" r="15" className="fill-volcano/85 dark:fill-volcano-dark/85" />
            <circle cx="436" cy="336" r="22" className="fill-volcano dark:fill-volcano-dark" />
            <circle
              cx="462"
              cy="346"
              r="18"
              className="fill-maquilishuat/90 dark:fill-maquilishuat-dark/90"
            />
            <circle
              cx="412"
              cy="350"
              r="14"
              className="fill-maquilishuat/75 dark:fill-maquilishuat-dark/75"
            />
          </g>
        </svg>

        {/* Swooping Torogoz illustration */}
        <div
          style={{
            transform: `translate3d(${tilt.x * 18}px, ${tilt.y * 14}px, 0) rotate(${tilt.x * 7}deg)`,
          }}
          className="relative z-10 flex h-full w-full items-center justify-center p-6 transition-transform duration-300 ease-out"
        >
          <TorogozIllustration
            variant="full"
            className="h-[82%] w-[82%] drop-shadow-[0_12px_18px_rgba(22,35,28,0.18)] dark:drop-shadow-[0_0_24px_rgba(250,246,240,0.32)]"
          />
        </div>

        {/* Interactive drifting maquilishuat petals */}
        {petals.map((petal) => (
          <span
            key={petal.id}
            aria-hidden="true"
            style={
              {
                left: `${petal.x}%`,
                top: `${petal.y}%`,
                width: `${petal.size}px`,
                height: `${Math.round(petal.size * 0.65)}px`,
                "--tx": `${petal.tx}px`,
                "--ty": `${petal.ty}px`,
                "--rot": `${petal.rot}deg`,
              } as React.CSSProperties
            }
            className={`animate-petal-drift pointer-events-none absolute z-20 rounded-full ${petal.colorClass}`}
          />
        ))}
      </div>

      {burstCount > 0 ? (
        <div className="flex justify-end px-1 text-xs">
          <span className="font-medium text-maquilishuat dark:text-maquilishuat-dark">
            {burstCount}×
          </span>
        </div>
      ) : null}
    </div>
  );
}
