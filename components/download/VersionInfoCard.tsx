"use client";

import {
  Check,
  Copy,
  FileText,
  Fingerprint,
  HardDrive,
  Package,
  Smartphone,
} from "lucide-react";
import { useState } from "react";
import {
  ANDROID_MIN_SDK,
  ANDROID_PACKAGE_ID,
  ANDROID_REQUIREMENT,
  type ApkReleaseInfo,
} from "./constants";

interface VersionInfoCardProps {
  release: ApkReleaseInfo;
}

export function VersionInfoCard({ release }: VersionInfoCardProps) {
  const [copiedSha, setCopiedSha] = useState(false);

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(release.sha256);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2000);
    } catch {
      setCopiedSha(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
            Version &amp; Build Details
          </h2>
          <p className="mt-1 text-xs text-muted">
            {release.releaseTitle} • {release.publishedAtLabel}
          </p>
        </div>

        <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
          {release.version}
        </span>
      </div>

      {/* Metadata Grid */}
      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-3.5">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
            <Smartphone className="size-3.5 text-brand" aria-hidden="true" />
            <span>Android Requirement</span>
          </dt>
          <dd className="mt-1 text-sm font-semibold text-foreground">
            {ANDROID_REQUIREMENT}
          </dd>
          <p className="mt-0.5 text-[11px] text-muted">
            minSdk = {ANDROID_MIN_SDK} (Android Nougat or newer)
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-3.5">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
            <HardDrive className="size-3.5 text-brand" aria-hidden="true" />
            <span>APK File Size</span>
          </dt>
          <dd className="mt-1 text-sm font-semibold text-foreground">
            {release.fileSizeLabel}
          </dd>
          <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
            {release.assetName}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-3.5 sm:col-span-2">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
            <Package className="size-3.5 text-brand" aria-hidden="true" />
            <span>Android Package ID</span>
          </dt>
          <dd className="mt-1 font-mono text-sm font-semibold text-foreground">
            {ANDROID_PACKAGE_ID}
          </dd>
        </div>

        <div className="rounded-xl border border-border bg-surface p-3.5 sm:col-span-2">
          <div className="flex items-center justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <Fingerprint
                className="size-3.5 text-brand"
                aria-hidden="true"
              />
              <span>
                SHA-256 Checksum
                {release.isPlaceholderChecksum ? " (Placeholder)" : ""}
              </span>
            </dt>

            <button
              type="button"
              onClick={handleCopySha}
              aria-label={
                copiedSha ? "Copied SHA-256 checksum" : "Copy SHA-256 checksum"
              }
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand cursor-pointer"
            >
              {copiedSha ? (
                <>
                  <Check className="size-3 text-brand" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <dd className="mt-1.5 break-all font-mono text-xs text-foreground">
            {release.sha256}
          </dd>
          {release.isPlaceholderChecksum && (
            <p className="mt-1 text-[11px] text-muted">
              Verified SHA-256 digest will appear automatically once published
              in the GitHub release notes or asset metadata.
            </p>
          )}
        </div>
      </dl>

      {/* Release Changelog */}
      <div className="mt-6 border-t border-border pt-5">
        <div className="flex items-center gap-2">
          <FileText className="size-4 text-brand" aria-hidden="true" />
          <h3 className="font-display text-sm font-bold text-foreground">
            Release Changelog ({release.version})
          </h3>
        </div>

        <ul className="mt-3 space-y-2.5">
          {release.changelog.map((entry, idx) => (
            <li
              key={`${idx}-${entry.slice(0, 24)}`}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
            >
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
              />
              <span>{entry}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
