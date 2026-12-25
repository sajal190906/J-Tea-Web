import "@/components/legal/legal.css";
import { Bug, Download, Flag, HelpCircle, Mail, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/legal/FaqAccordion";

export const metadata: Metadata = {
  title: "Help & FAQ",
  description:
    "Searchable FAQs, @mail.jiit.ac.in login troubleshooting, Ghost Mode & leaderboard privacy help, Android APK install steps, and moderation contact for J-Tea.",
  alternates: {
    canonical: "/help",
  },
  openGraph: {
    type: "website",
    url: "/help",
    title: "Help, FAQ & Support | J-Tea",
    description:
      "Find answers on JIIT email login, Ghost Mode, leaderboard privacy controls, Skill Swap, and Android 7.0+ APK installation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Help, FAQ & Support | J-Tea",
    description:
      "Find answers on JIIT email login, Ghost Mode, leaderboard privacy controls, Skill Swap, and Android 7.0+ APK installation.",
  },
};

export default function HelpPage() {
  return (
    <section className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-xs">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
          <HelpCircle className="size-3.5" aria-hidden="true" />
          <span>J-Tea Support Center</span>
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Help, FAQ &amp; Troubleshooting
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          Quick answers for verified{" "}
          <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm font-semibold text-foreground">
            @mail.jiit.ac.in
          </code>{" "}
          students covering campus login, leaderboard &amp; map privacy
          controls, Skill Swap, Ghost Mode, Campus Feed, Campus Events, and
          Android 7.0+ APK installation.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/download"
            className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground transition-colors hover:bg-brand-hover"
          >
            <Download className="size-3.5" aria-hidden="true" />
            <span>Go to Download Hub</span>
          </Link>
          <a
            href="#contact"
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand"
          >
            <Mail className="size-3.5" aria-hidden="true" />
            <span>Contact / Report Issue</span>
          </a>
        </div>
      </div>

      {/* Searchable FAQ Accordion */}
      <FaqAccordion />

      {/* Contact & Report Anchor (linked from shared Footer) */}
      <div
        id="contact"
        className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-xs"
      >
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            <span>Student Support &amp; Safety</span>
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
            Contact &amp; Report
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Need help verifying your{" "}
            <code className="rounded bg-surface px-1 py-0.5 font-mono text-xs text-foreground">
              @mail.jiit.ac.in
            </code>{" "}
            account, reporting a bug in{" "}
            <code className="rounded bg-surface px-1 py-0.5 font-mono text-xs text-foreground">
              com.example.j_tea
            </code>
            , or flagging abusive campus content? Use the right channel below.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface p-5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <Flag className="size-4" aria-hidden="true" />
            </span>
            <h3 className="mt-3.5 font-display text-sm font-bold text-foreground">
              Content &amp; Safety Reports
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Use the in-app Report button on any post, event, or profile for
              fastest moderation review, or email our moderation desk with the
              relevant username and screenshot.
            </p>
            <a
              href="mailto:support@j-tea.app?subject=J-Tea%20Safety%20%2F%20UGC%20Report"
              className="mt-3 inline-flex text-xs font-semibold text-brand underline decoration-brand/40 underline-offset-4 hover:text-brand-hover"
            >
              support@j-tea.app
            </a>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <Bug className="size-4" aria-hidden="true" />
            </span>
            <h3 className="mt-3.5 font-display text-sm font-bold text-foreground">
              Bug &amp; APK Install Issues
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Include your Android version (Android 7.0+ / API 24+), device
              model, and J-Tea APK version so maintainers can reproduce and fix
              issues quickly.
            </p>
            <a
              href="https://github.com/mohdsaim123/J-TEA/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-xs font-semibold text-brand underline decoration-brand/40 underline-offset-4 hover:text-brand-hover"
            >
              Open GitHub Issue
            </a>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <Mail className="size-4" aria-hidden="true" />
            </span>
            <h3 className="mt-3.5 font-display text-sm font-bold text-foreground">
              Privacy &amp; Account Deletion
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Request account deletion, data export, or verification support
              from your registered{" "}
              <span className="font-medium text-foreground">
                @mail.jiit.ac.in
              </span>{" "}
              email address.
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
              <Link
                href="/privacy"
                className="text-brand underline decoration-brand/40 underline-offset-4 hover:text-brand-hover"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-brand underline decoration-brand/40 underline-offset-4 hover:text-brand-hover"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
