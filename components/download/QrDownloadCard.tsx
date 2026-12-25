"use client";

import { Check, Copy, Smartphone } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { ANDROID_REQUIREMENT } from "./constants";

interface QrDownloadCardProps {
  qrTargetUrl: string;
  isDirectApk: boolean;
}

export function QrDownloadCard({
  qrTargetUrl,
  isDirectApk,
}: QrDownloadCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(qrTargetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-xs">
      <div className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
        <Smartphone className="size-3.5" aria-hidden="true" />
        <span>On Desktop? Scan with Android</span>
      </div>

      {/* High-contrast white quiet zone ensures reliable QR scanning in Light & Dark modes */}
      <div className="mt-5 rounded-2xl border border-border bg-white p-4 shadow-xs ring-1 ring-black/5 dark:ring-white/15">
        <QRCodeSVG
          value={qrTargetUrl}
          size={184}
          level="M"
          bgColor="#ffffff"
          fgColor="#171717"
          title={
            isDirectApk
              ? "QR code for direct J-Tea Android APK download"
              : "QR code for J-Tea GitHub Releases page"
          }
        />
      </div>

      <p className="mt-4 text-sm font-semibold text-foreground">
        {isDirectApk
          ? "Scan to download APK directly"
          : "Scan to open J-Tea Releases"}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-muted">
        {isDirectApk
          ? `Point your Android phone camera here to fetch the signed APK (${ANDROID_REQUIREMENT}).`
          : "No direct APK asset is published yet. Scanning opens the GitHub Releases page for the latest build."}
      </p>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={
          copied
            ? "Copied download URL"
            : isDirectApk
              ? "Copy APK download URL"
              : "Copy Releases URL"
        }
        className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="size-3.5 text-brand" aria-hidden="true" />
            <span>Link copied</span>
          </>
        ) : (
          <>
            <Copy className="size-3.5" aria-hidden="true" />
            <span>
              {isDirectApk ? "Copy APK download URL" : "Copy Releases URL"}
            </span>
          </>
        )}
      </button>
    </div>
  );
}
