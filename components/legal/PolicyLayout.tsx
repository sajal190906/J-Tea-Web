import { Calendar, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export interface PolicySection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface PolicyLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  highlights?: {
    label: string;
    detail: string;
  }[];
  sections: readonly PolicySection[];
  relatedLink: {
    label: string;
    href: string;
  };
  footerNote?: ReactNode;
}

export function PolicyLayout({
  badge,
  title,
  subtitle,
  lastUpdated,
  highlights,
  sections,
  relatedLink,
  footerNote,
}: PolicyLayoutProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      {/* Document Header (clean for both Web & Android in-app WebView) */}
      <header className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            <span>{badge}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
            <Calendar className="size-3.5 text-brand" aria-hidden="true" />
            <span>Last Updated: {lastUpdated}</span>
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {subtitle}
        </p>

        {highlights && highlights.length > 0 && (
          <div className="mt-6 grid gap-3 border-t border-border pt-6 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-surface p-3.5"
              >
                <p className="text-xs font-bold text-brand">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Quick Section Jump Links */}
        <nav
          aria-label={`${title} sections`}
          className="mt-6 border-t border-border pt-5"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Contents
          </p>
          <ol className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium">
            {sections.map((section, idx) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-muted transition-colors hover:text-brand hover:underline"
                >
                  {idx + 1}. {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      {/* Policy Sections */}
      <div className="mt-6 space-y-5">
        {sections.map((section, idx) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs"
          >
            <h2 className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {idx + 1}. {section.title}
            </h2>

            <div className="mt-3 space-y-3 break-words text-sm leading-relaxed text-muted sm:text-[15px]">
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={`${section.id}-p-${pIdx}`}>{paragraph}</p>
              ))}
            </div>

            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-4 space-y-2.5 border-t border-border/70 pt-4">
                {section.bullets.map((bullet, bIdx) => (
                  <li
                    key={`${section.id}-b-${bIdx}`}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Bottom Policy Navigation */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="text-xs leading-relaxed text-muted">
          {footerNote ?? (
            <span>
              Questions or moderation requests? Reach us anytime via{" "}
              <Link
                href="/help#contact"
                className="font-semibold text-brand underline decoration-brand/40 underline-offset-4 hover:text-brand-hover"
              >
                Help &amp; Contact
              </Link>
              .
            </span>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap gap-2.5">
          <Link
            href={relatedLink.href}
            className="inline-flex min-h-10 items-center rounded-lg border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand"
          >
            {relatedLink.label}
          </Link>
          <Link
            href="/help#contact"
            className="inline-flex min-h-10 items-center rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground transition-colors hover:bg-brand-hover"
          >
            Contact / Report
          </Link>
        </div>
      </div>
    </article>
  );
}
