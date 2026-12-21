"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HOME_URL, NavigationData, navigationTranslations } from "../../config/navigation";
import { useTranslations } from "../../features/translation";
import { TorogozIllustration } from "../Torogoz";
import { PreferencesControls } from "./PreferencesControls";
import { headerTranslations } from "./translations";

function navLinkActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslations(headerTranslations);
  const { t: tNav } = useTranslations(navigationTranslations);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-secondary-border/90 bg-canvas/90 backdrop-blur-md dark:border-secondary-borderDark/90 dark:bg-canvas-dark/90">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-canopy via-torogoz via-50% to-maquilishuat dark:from-canopy-dark dark:via-torogoz-dark dark:to-maquilishuat-dark"
        />
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label={t("openMenu")}
              aria-expanded={isMenuOpen}
              className="focus-ring inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-secondary-border bg-surface text-ink transition-colors hover:border-torogoz sm:hidden dark:border-secondary-borderDark dark:bg-surface-dark dark:text-ink-dark dark:hover:border-torogoz-dark"
            >
              <span className="h-0.5 w-5 rounded bg-current" />
              <span className="h-0.5 w-5 rounded bg-current" />
              <span className="h-0.5 w-5 rounded bg-current" />
            </button>

            <Link
              href={HOME_URL}
              className="focus-ring group inline-flex items-center gap-2.5 rounded-lg py-1 pr-1"
            >
              <TorogozIllustration
                variant="mark"
                className="h-8 w-8 transition-transform duration-300 group-hover:-rotate-6"
              />
              <span className="font-display text-xl font-bold tracking-tight text-ink dark:text-ink-dark">
                {t("brand")}
              </span>
            </Link>
          </div>

          <nav className="hidden items-center gap-1 sm:flex" aria-label={t("navAriaLabel")}>
            {NavigationData.map((item) => {
              const active = navLinkActive(pathname, item.url);
              return (
                <Link
                  key={item.id}
                  href={item.url}
                  aria-current={active ? "page" : undefined}
                  className={`focus-ring rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-torogoz-soft text-torogoz dark:bg-torogoz-darkSoft dark:text-torogoz-dark"
                      : "text-ink-muted hover:bg-surface-tinted hover:text-ink dark:text-ink-mutedDark dark:hover:bg-surface-tintedDark dark:hover:text-ink-dark"
                  }`}
                >
                  {tNav(item.id)}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center sm:flex">
            <PreferencesControls />
          </div>
        </div>
      </header>

      {isMenuOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("navAriaLabel")}
          className="fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto bg-canvas/98 px-6 py-6 backdrop-blur-md dark:bg-canvas-dark/98"
        >
          <div className="flex items-center justify-between">
            <Link
              href={HOME_URL}
              onClick={() => setIsMenuOpen(false)}
              className="focus-ring inline-flex items-center gap-2.5 rounded-lg py-1"
            >
              <TorogozIllustration variant="mark" className="h-8 w-8" />
              <span className="font-display text-lg font-bold text-ink dark:text-ink-dark">
                {t("brand")}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label={t("closeMenu")}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-lg border border-secondary-border bg-surface text-xl leading-none text-ink transition-colors hover:border-maquilishuat dark:border-secondary-borderDark dark:bg-surface-dark dark:text-ink-dark dark:hover:border-maquilishuat-dark"
            >
              ×
            </button>
          </div>
          <nav
            className="flex flex-1 flex-col items-center justify-center gap-4 py-8"
            aria-label={t("navAriaLabel")}
          >
            {NavigationData.map((item) => {
              const active = navLinkActive(pathname, item.url);
              return (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={() => setIsMenuOpen(false)}
                  className={`focus-ring rounded-full px-6 py-3 font-display text-2xl font-semibold transition-colors ${
                    active
                      ? "bg-torogoz text-white dark:bg-torogoz-dark dark:text-canvas-dark"
                      : "text-ink hover:bg-surface-tinted dark:text-ink-dark dark:hover:bg-surface-tintedDark"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {tNav(item.id)}
                </Link>
              );
            })}
          </nav>
          <div className="flex justify-center pb-4">
            <PreferencesControls />
          </div>
        </div>
      ) : null}
    </>
  );
}
