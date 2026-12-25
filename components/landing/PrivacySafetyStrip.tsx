import { Ghost, ShieldCheck, Sliders } from "lucide-react";
import { SAFETY_PILLARS } from "./data";

const PILLAR_ICONS = {
  "verified-domain": ShieldCheck,
  "granular-controls": Sliders,
  "ghost-mode": Ghost,
} as const;

export function PrivacySafetyStrip() {
  return (
    <section className="border-b border-border bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              <span>Privacy &amp; Safety First</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built for JIIT Privacy &amp; Safety.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Campus apps should never force you to overshare. J-Tea puts every
              verified student in control of their academic stats, display name,
              and live map presence.
            </p>
          </div>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {SAFETY_PILLARS.map((pillar) => {
            const Icon =
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ??
              ShieldCheck;

            return (
              <li
                key={pillar.id}
                className="landing-scroll-reveal flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand/45"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
