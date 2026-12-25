import { ArrowDown, Download, ShieldCheck, Smartphone } from "lucide-react";
import Link from "next/link";
import { APP_RELEASE } from "./data";
import { PhoneMockup } from "./PhoneMockup";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-canvas">
      {/* Subtle top Tea Green atmospheric gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px] bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--brand-accent)_12%,transparent),transparent_68%)]"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            {/* Latest Version Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand-soft px-3.5 py-1.5 text-xs font-semibold text-brand">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-brand"
              />
              <span>{APP_RELEASE.pillLabel}</span>
            </div>

            {/* Single Page H1 */}
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Your JIIT campus,{" "}
              <span className="text-brand">connected in one cup.</span>
            </h1>

            {/* Student-Focused Subheadline */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              The social, academic, and campus navigation Android app built
              exclusively for verified{" "}
              <code className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[0.92em] font-semibold text-foreground">
                {APP_RELEASE.campusDomain}
              </code>{" "}
              students. Swap skills, check Academic &amp; Badges leaderboards on
              your own privacy terms, navigate JIIT with Ghost Mode, and catch
              daily campus updates &amp; events.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/download"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-all duration-150 hover:bg-brand-hover active:scale-[0.99] sm:text-base"
              >
                <Download className="size-4.5" aria-hidden="true" />
                <span>Download APK (Android)</span>
              </Link>

              <a
                href="#features"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand sm:text-base"
              >
                <span>Explore Features</span>
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>

            {/* Quick Student Trust Facts */}
            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-muted sm:text-sm">
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-brand" aria-hidden="true" />
                <span>Verified JIIT Students Only</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Smartphone className="size-4 text-brand" aria-hidden="true" />
                <span>Direct Signed Android APK</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 rounded-full bg-brand"
                />
                <span>Light &amp; Dark Campus UI</span>
              </li>
            </ul>
          </div>

          {/* Right Interactive Phone Preview */}
          <div className="lg:col-span-5">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
