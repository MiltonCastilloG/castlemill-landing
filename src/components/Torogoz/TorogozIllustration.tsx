/* eslint-disable @next/next/no-img-element */
import React from "react";

type TorogozIllustrationProps = {
  className?: string;
  variant?: "full" | "mark";
  decorative?: boolean;
};

/**
 * Illustrated Torogoz (Eumomota superciliosa), El Salvador's national bird.
 * - "mark": crisp monochrome flying silhouette (dark ink in light mode, chalk in dark mode)
 *   with a green-aquamarine eye accent for the header and small placements.
 * - "full": detailed full-color flying Torogoz centerpiece for hero scenes.
 */
export function TorogozIllustration({
  className = "h-64 w-64",
  variant = "full",
  decorative = true,
}: TorogozIllustrationProps) {
  const alt = decorative ? "" : "Torogoz (Eumomota superciliosa), El Salvador's national bird";
  const ariaHidden = decorative ? "true" : undefined;

  if (variant === "mark") {
    return (
      <>
        <img
          src="/images/torogoz-mark-light.webp"
          width={256}
          height={256}
          alt={alt}
          aria-hidden={ariaHidden}
          draggable={false}
          decoding="async"
          className={`select-none object-contain dark:hidden ${className}`}
        />
        <img
          src="/images/torogoz-mark-dark.webp"
          width={256}
          height={256}
          alt={alt}
          aria-hidden={ariaHidden}
          draggable={false}
          decoding="async"
          className={`hidden select-none object-contain dark:block ${className}`}
        />
      </>
    );
  }

  return (
    <img
      src="/images/torogoz-hero.webp"
      width={1024}
      height={1024}
      alt={alt}
      aria-hidden={ariaHidden}
      draggable={false}
      decoding="async"
      className={`select-none object-contain ${className}`}
    />
  );
}
