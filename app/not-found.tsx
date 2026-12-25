import { Download, HelpCircle, Home } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The J-Tea page you requested could not be found.",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
      <div className="w-full rounded-3xl border border-border bg-card p-8 shadow-xs sm:p-12">
        <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand-soft px-3.5 py-1 text-xs font-bold tracking-wide text-brand">
          404 • Not Found
        </span>

        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          This cup is empty.
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Head back to J-Tea home or grab the latest Android APK directly.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-xs transition-colors hover:bg-brand-hover"
          >
            <Home className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/download"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>Download J-Tea APK</span>
          </Link>

          <Link
            href="/help"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand"
          >
            <HelpCircle className="size-4" aria-hidden="true" />
            <span>Help &amp; FAQ</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
