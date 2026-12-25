"use client";

import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  Repeat2,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  ANDROID_PACKAGE_ID,
  ANDROID_REQUIREMENT,
} from "./constants";

interface ProfileDeepLinkCardProps {
  username: string;
  appLinkUrl: string;
}

function getInitials(handle: string): string {
  const cleaned = handle.replace(/[^a-zA-Z0-9]/g, "");
  if (cleaned.length >= 2) {
    return cleaned.slice(0, 2).toUpperCase();
  }
  return cleaned.slice(0, 1).toUpperCase() || "JT";
}

export function ProfileDeepLinkCard({
  username,
  appLinkUrl,
}: ProfileDeepLinkCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(appLinkUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
        {/* Subtle Tea Green Card Header Band */}
        <div className="border-b border-border bg-surface px-6 py-6 sm:px-8">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              <span>JIIT Campus Profile</span>
            </span>

            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Copied profile link" : "Copy profile link"}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-brand" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-brand font-display text-xl font-extrabold text-brand-foreground shadow-xs">
              {getInitials(username)}
            </div>
            <div className="min-w-0">
              <h1 className="truncate font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                View @{username} on J-Tea
              </h1>
              <p className="mt-1 text-sm text-muted">
                Verified{" "}
                <code className="rounded bg-card px-1.5 py-0.5 font-mono text-xs text-foreground">
                  @mail.jiit.ac.in
                </code>{" "}
                student profile link
              </p>
            </div>
          </div>
        </div>

        {/* Body & Deep-Link Actions */}
        <div className="p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-muted">
            Student profiles—including customizable past-exam rank badges,
            linked social handles, and Skill Swap listings—are private to
            verified JIIT students inside the J-Tea Android app.
          </p>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs font-medium text-foreground">
              <Award className="size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>Past-Exam &amp; Campus Badges</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs font-medium text-foreground">
              <Repeat2
                className="size-4 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>Peer Skill Swap Listings</span>
            </div>
          </div>

          {/* Primary & Fallback CTAs */}
          <div className="mt-7 flex flex-col gap-3">
            <a
              href={appLinkUrl}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand-hover sm:text-base"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              <span>Open in App</span>
            </a>

            <Link
              href="/download"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand sm:text-base"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>Download J-Tea APK</span>
            </Link>
          </div>

          {/* App Link Technical Footer */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="size-3.5 text-brand" aria-hidden="true" />
              <span>{ANDROID_REQUIREMENT}</span>
            </span>
            <span className="font-mono text-[11px]">{ANDROID_PACKAGE_ID}</span>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-muted">
        Already installed J-Tea on Android? Tapping{" "}
        <span className="font-semibold text-foreground">Open in App</span> opens{" "}
        <code className="break-all font-mono text-[11px] text-foreground">
          {appLinkUrl}
        </code>{" "}
        via Android App Links.
      </p>
    </div>
  );
}
