import "@/components/download/download.css";
import {
  AlertCircle,
  Download,
  ExternalLink,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InstallGuideAccordion } from "@/components/download/InstallGuideAccordion";
import { QrDownloadCard } from "@/components/download/QrDownloadCard";
import {
  ANDROID_PACKAGE_ID,
  ANDROID_REQUIREMENT,
} from "@/components/download/constants";
import { getLatestApkRelease } from "@/components/download/release";
import { VersionInfoCard } from "@/components/download/VersionInfoCard";

export const metadata: Metadata = {
  title: "Download APK",
  description:
    "Download the latest J-Tea Android APK (Android 7.0+ / API 24+) for verified JIIT students (@mail.jiit.ac.in), complete with QR code, SHA-256 checksum, and install steps.",
  alternates: {
    canonical: "/download",
  },
  openGraph: {
    type: "website",
    url: "/download",
    title: "Download J-Tea APK for Android | J-Tea",
    description:
      "Get the latest J-Tea Android APK for verified @mail.jiit.ac.in students with QR download, version info, and Android 7.0+ install instructions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Download J-Tea APK for Android | J-Tea",
    description:
      "Get the latest J-Tea Android APK for verified @mail.jiit.ac.in students with QR download, version info, and Android 7.0+ install instructions.",
  },
};

async function DownloadHubContent() {
  const release = await getLatestApkRelease();
  const qrTargetUrl = release.downloadUrl ?? release.releasesPageUrl;

  return (
    <div className="space-y-8">
      {/* Primary Download Banner + QR Card */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-xs lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
            <span>
              {release.version} • {ANDROID_REQUIREMENT}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Download J-Tea for Android
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
            Direct Android APK distribution for verified{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm font-semibold text-foreground">
              @mail.jiit.ac.in
            </code>{" "}
            students. Built for {ANDROID_REQUIREMENT} (package{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">
              {ANDROID_PACKAGE_ID}
            </code>
            ).
          </p>

          {release.isAvailable && release.downloadUrl ? (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={release.downloadUrl}
                download
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand-hover sm:text-base"
              >
                <Download className="size-4.5" aria-hidden="true" />
                <span>Download APK ({release.version})</span>
              </a>

              <a
                href={release.releasesPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand"
              >
                <span>GitHub Releases</span>
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-brand/30 bg-brand-soft/65 p-4 text-sm"
              >
                <AlertCircle
                  className="mt-0.5 size-5 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-foreground">
                    Signed APK release is being prepared
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    No published <code className="font-mono">.apk</code> asset
                    was found on GitHub Releases yet (and{" "}
                    <code className="font-mono">
                      NEXT_PUBLIC_APK_DOWNLOAD_URL
                    </code>{" "}
                    is unset). Once the first signed beta APK is uploaded, the
                    direct download button will activate here automatically.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={release.releasesPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand-hover"
                >
                  <span>Check GitHub Releases</span>
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>

                <Link
                  href="/help#contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand"
                >
                  <HelpCircle className="size-4" aria-hidden="true" />
                  <span>Request Beta Access / Help</span>
                </Link>
              </div>
            </div>
          )}

          {/* Quick Assurance Strip */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-xs font-medium text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-brand" aria-hidden="true" />
              <span>JIIT @mail.jiit.ac.in Login Required</span>
            </span>
            <span>Size: {release.fileSizeLabel}</span>
            <Link
              href="/privacy"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-brand"
            >
              Privacy Policy
            </Link>
            <Link
              href="/help"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-brand"
            >
              Install Troubleshooting
            </Link>
          </div>
        </div>

        {/* Right: Auto-generated QR Code Card */}
        <div className="lg:col-span-4">
          <QrDownloadCard
            qrTargetUrl={qrTargetUrl}
            isDirectApk={release.isAvailable}
          />
        </div>
      </div>

      {/* Version Info Card & Expandable Install Guide */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <VersionInfoCard release={release} />
        </div>
        <div className="lg:col-span-5">
          <InstallGuideAccordion />
        </div>
      </div>
    </div>
  );
}

function DownloadHubSkeleton() {
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Loading release details">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="h-80 animate-pulse rounded-2xl border border-border bg-card lg:col-span-8" />
        <div className="h-80 animate-pulse rounded-2xl border border-border bg-card lg:col-span-4" />
      </div>
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="h-96 animate-pulse rounded-2xl border border-border bg-card lg:col-span-7" />
        <div className="h-96 animate-pulse rounded-2xl border border-border bg-card lg:col-span-5" />
      </div>
    </div>
  );
}

export default function DownloadPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Suspense fallback={<DownloadHubSkeleton />}>
        <DownloadHubContent />
      </Suspense>
    </section>
  );
}
