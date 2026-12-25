import {
  ArrowRight,
  Download,
  HelpCircle,
  MailCheck,
  Settings2,
} from "lucide-react";
import Link from "next/link";
import { APP_RELEASE, INSTALL_STEPS } from "./data";

const STEP_ICONS = [Download, Settings2, MailCheck] as const;

export function InstallStepsStrip() {
  return (
    <section className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <span className="inline-flex items-center rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
                Quick Setup • Under 2 Minutes
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How to install J-Tea on Android.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Get started directly with our signed Android APK (
                {APP_RELEASE.pillLabel}). No Play Store waitlist required.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/download"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-xs transition-colors hover:bg-brand-hover"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>Download APK (Android)</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/help"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand"
              >
                <HelpCircle className="size-4" aria-hidden="true" />
                <span>Install Help</span>
              </Link>
            </div>
          </div>

          {/* 3-Step Visual Ordered List */}
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {INSTALL_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index] ?? Download;
              return (
                <li
                  key={step.stepNumber}
                  className="landing-scroll-reveal relative flex flex-col rounded-2xl border border-border bg-surface p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 text-xs font-bold text-brand-foreground">
                      <span>Step {step.stepNumber}</span>
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-xl border border-border bg-card text-brand">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>

                  <p className="mt-4 border-t border-border pt-3 text-xs font-medium text-brand">
                    {step.hint}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
