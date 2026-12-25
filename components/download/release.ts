import { cacheLife } from "next/cache";
import {
  DEFAULT_SHA256_PLACEHOLDER,
  FALLBACK_CHANGELOG,
  GITHUB_RELEASES_LATEST_URL,
  type ApkReleaseInfo,
} from "./constants";

const GITHUB_RELEASES_API_URL =
  "https://api.github.com/repos/mohdsaim123/J-TEA/releases/latest";

interface GitHubAsset {
  name?: string;
  browser_download_url?: string;
  size?: number;
  digest?: string | null;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  name?: string;
  html_url?: string;
  body?: string;
  published_at?: string;
  assets?: GitHubAsset[];
}

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "TBD (~28 MB est.)";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${mb.toFixed(1)} MB`;
  }
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}

function parseReleaseNotes(body?: string): string[] {
  if (!body) return [...FALLBACK_CHANGELOG];

  const lines = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"))
    .map((line) => line.replace(/^[-*•]\s+/, "").trim())
    .filter((line) => line.length > 0)
    .slice(0, 6);

  return lines.length > 0 ? lines : [...FALLBACK_CHANGELOG];
}

function extractSha256(body?: string, digest?: string | null): string | null {
  if (digest) {
    const cleaned = digest.replace(/^sha256:/i, "").trim();
    if (/^[a-f0-9]{64}$/i.test(cleaned)) {
      return cleaned.toLowerCase();
    }
  }

  if (body) {
    const match = body.match(/\b([a-f0-9]{64})\b/i);
    if (match) {
      return match[1].toLowerCase();
    }
  }

  return null;
}

function formatPublishedDate(iso?: string): string {
  if (!iso) return "Awaiting signed release";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Latest release";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export async function getLatestApkRelease(): Promise<ApkReleaseInfo> {
  "use cache";
  cacheLife("hours");

  const envUrl = process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL?.trim() || null;
  const envVersion = process.env.NEXT_PUBLIC_APK_VERSION?.trim() || null;
  const rawEnvSha = process.env.NEXT_PUBLIC_APK_SHA256?.trim() || null;
  const envSha =
    rawEnvSha && /^[a-f0-9]{64}$/i.test(rawEnvSha)
      ? rawEnvSha.toLowerCase()
      : null;

  let ghRelease: GitHubReleaseResponse | null = null;
  try {
    const res = await fetch(GITHUB_RELEASES_API_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "J-Tea-Web/1.0",
      },
      signal: AbortSignal.timeout(4000),
    });

    if (res.ok) {
      ghRelease = (await res.json()) as GitHubReleaseResponse;
    }
  } catch {
    ghRelease = null;
  }

  const apkAsset = ghRelease?.assets?.find((asset) =>
    asset.name?.toLowerCase().endsWith(".apk")
  );

  const githubApkUrl = apkAsset?.browser_download_url || null;
  const resolvedDownloadUrl = envUrl || githubApkUrl;
  const extractedSha =
    (envUrl ? envSha : null) || extractSha256(ghRelease?.body, apkAsset?.digest);

  if (resolvedDownloadUrl) {
    return {
      version:
        (envUrl ? envVersion : null) || ghRelease?.tag_name || "v1.0.0-beta",
      releaseTitle: ghRelease?.name || "J-Tea Android Beta",
      downloadUrl: resolvedDownloadUrl,
      releasesPageUrl: ghRelease?.html_url || GITHUB_RELEASES_LATEST_URL,
      assetName: apkAsset?.name || "j-tea-latest.apk",
      fileSizeLabel: formatBytes(apkAsset?.size),
      sha256: extractedSha || DEFAULT_SHA256_PLACEHOLDER,
      isPlaceholderChecksum: !extractedSha,
      publishedAtLabel:
        envUrl && !ghRelease
          ? "Direct release build"
          : formatPublishedDate(ghRelease?.published_at),
      changelog: parseReleaseNotes(ghRelease?.body),
      source: envUrl ? "env" : "github",
      isAvailable: true,
    };
  }

  return {
    version: ghRelease?.tag_name || "v1.0.0-beta",
    releaseTitle: "J-Tea Android Beta",
    downloadUrl: null,
    releasesPageUrl: ghRelease?.html_url || GITHUB_RELEASES_LATEST_URL,
    assetName: "j-tea-v1.0.0-beta.apk",
    fileSizeLabel: "TBD (~28 MB est.)",
    sha256: DEFAULT_SHA256_PLACEHOLDER,
    isPlaceholderChecksum: true,
    publishedAtLabel: "Release publishing soon",
    changelog: [...FALLBACK_CHANGELOG],
    source: "fallback",
    isAvailable: false,
  };
}
