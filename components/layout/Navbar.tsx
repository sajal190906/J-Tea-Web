"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useId, useRef, useState } from "react";
import { siteConfig } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopNavList({ pathname }: { pathname: string | null }) {
  return (
    <>
      {siteConfig.navLinks.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "relative rounded-lg bg-brand-soft px-3.5 py-2 text-sm font-semibold text-brand transition-colors"
                : "rounded-lg px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
            }
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

function DesktopNavActive() {
  const pathname = usePathname();
  return <DesktopNavList pathname={pathname} />;
}

function MobileNavList({
  pathname,
  onNavigate,
}: {
  pathname: string | null;
  onNavigate: () => void;
}) {
  return (
    <>
      {siteConfig.navLinks.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded-lg bg-brand-soft px-3.5 py-2.5 text-sm font-semibold text-brand"
                : "rounded-lg px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
            }
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

function MobileNavActive({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  return <MobileNavList pathname={pathname} onNavigate={onNavigate} />;
}

function RouteChangeCloser({ onRouteChange }: { onRouteChange: () => void }) {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      onRouteChange();
    }
  }, [pathname, onRouteChange]);
  return null;
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuId = useId();
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-canvas/85 backdrop-blur-md">
      <Suspense fallback={null}>
        <RouteChangeCloser onRouteChange={closeMobileMenu} />
      </Suspense>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-md"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-xs transition-transform duration-150 group-hover:scale-[1.03]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-5"
              aria-hidden="true"
            >
              <path
                d="M17 8h1a4 4 0 0 1 0 8h-1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 2v3M10 2v3M14 2v3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex items-center gap-2">
            <span className="font-display text-lg font-bold tracking-tight text-foreground">
              {siteConfig.name}
            </span>
            <span className="hidden rounded-full border border-brand/25 bg-brand-soft px-2 py-0.5 text-[11px] font-semibold tracking-wide text-brand sm:inline-block">
              JIIT
            </span>
          </span>
        </Link>

        {/* Primary Navigation (Desktop) */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <Suspense fallback={<DesktopNavList pathname={null} />}>
            <DesktopNavActive />
          </Suspense>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <Link
            href={siteConfig.downloadHref}
            className="hidden items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground shadow-xs transition-colors hover:bg-brand-hover sm:inline-flex"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>Download APK</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-brand/50 hover:text-brand md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="size-4.5" aria-hidden="true" />
            ) : (
              <Menu className="size-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        id={mobileMenuId}
        hidden={!mobileMenuOpen}
        className={`border-t border-border bg-canvas px-4 py-4 transition-all duration-200 motion-reduce:transition-none md:hidden ${
          mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
        }`}
      >
        <nav
          aria-label="Mobile"
          className="mx-auto flex max-w-6xl flex-col gap-1.5"
        >
          <Suspense
            fallback={
              <MobileNavList
                pathname={null}
                onNavigate={closeMobileMenu}
              />
            }
          >
            <MobileNavActive onNavigate={closeMobileMenu} />
          </Suspense>

          <Link
            href={siteConfig.downloadHref}
            onClick={closeMobileMenu}
            className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand-hover sm:hidden"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>Download APK</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
