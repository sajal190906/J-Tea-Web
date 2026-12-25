export const ANDROID_PACKAGE_ID = "com.example.j_tea";
export const ANDROID_MIN_SDK = 24;
export const ANDROID_REQUIREMENT = "Android 7.0+ (API 24+)";
export const GITHUB_RELEASES_LATEST_URL =
  "https://github.com/mohdsaim123/J-TEA/releases/latest";

export const DEFAULT_SHA256_PLACEHOLDER =
  "PENDING_SIGNED_RELEASE_SHA256_CHECKSUM";

export const FALLBACK_CHANGELOG: readonly string[] = [
  "Verified @mail.jiit.ac.in student onboarding and profile cards with customizable past-exam rank badges.",
  "Peer-to-peer Skill Swap directory for trading technical and creative skills across JIIT batches.",
  "Academic & Badges Leaderboard with CGPA, SGPA, subject, semester, and sub-exam filters plus Hide CGPA and Mask Name privacy toggles.",
  "Smart Campus Map powered by Google Maps SDK with JIIT POIs, opt-in friend avatar visibility, Ghost Mode, and private Avoid List proximity alerts.",
  "Campus Feed with randomized photo, video, and text updates plus Official & Student-Hosted Campus Events with organizer analytics.",
];

export interface ApkReleaseInfo {
  version: string;
  releaseTitle: string;
  downloadUrl: string | null;
  releasesPageUrl: string;
  assetName: string;
  fileSizeLabel: string;
  sha256: string;
  isPlaceholderChecksum: boolean;
  publishedAtLabel: string;
  changelog: string[];
  source: "env" | "github" | "fallback";
  isAvailable: boolean;
}
