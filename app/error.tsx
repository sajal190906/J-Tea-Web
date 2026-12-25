"use client";

import { AlertTriangle, Download, Home, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

interface ErrorBoundaryProps {
  error: unknown;
  retry: () => void;
}

export default function ErrorPage({ error, retry }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error("J-Tea route error boundary caught:", error);
  }, [error]);

  const digest =
    error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : null;

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
      <div
        role="alert"
        className="w-full rounded-3xl border border-border bg-card p-8 shadow-xs sm:p-12"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-alert/10 text-alert">
          <AlertTriangle className="size-6" aria-hidden="true" />
        </span>

        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Something went wrong
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          An unexpected error interrupted this page. You can try reloading this
          section or navigate back to the home or download pages.
        </p>

        {digest && (
          <p className="mt-4 inline-block rounded-lg border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
            Reference ID: {digest}
          </p>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-xs transition-colors hover:bg-brand-hover cursor-pointer"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            <span>Try again</span>
          </button>

          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand"
          >
            <Home className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/download"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>Download APK</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
