export const APP_RELEASE = {
  version: "v1.0.0-beta",
  minAndroid: "Android 7.0+ (API 24+)",
  pillLabel: "v1.0.0-beta • Android 7.0+ (API 24+)",
  campusDomain: "@mail.jiit.ac.in",
} as const;

export type FeatureModuleId =
  | "profile"
  | "leaderboard"
  | "map"
  | "feed"
  | "events";

export interface FeatureModule {
  id: FeatureModuleId;
  shortLabel: string;
  title: string;
  eyebrow: string;
  summary: string;
  highlights: {
    label: string;
    detail: string;
  }[];
  privacyNote: string;
}

export const FEATURE_MODULES: readonly FeatureModule[] = [
  {
    id: "profile",
    shortLabel: "Profile & Skill Swap",
    title: "Verified JIIT Profiles & Peer Skill Swap",
    eyebrow: "Campus Identity",
    summary:
      "Every profile is backed by a verified @mail.jiit.ac.in address. Showcase your customizable past-exam rank badges, link your socials, share your campus card, and trade skills with peers across batches.",
    highlights: [
      {
        label: "Verified @mail.jiit.ac.in Identity",
        detail:
          "Campus-only student verification keeps profiles authentic across Sector 62 and Sector 128.",
      },
      {
        label: "Customizable Rank Badges & Socials",
        detail:
          "Pin past-exam achievement badges, attach GitHub, LinkedIn, or Instagram, and share a direct profile link.",
      },
      {
        label: "Peer-to-Peer Skill Swap Directory",
        detail:
          "List skills you can teach (DSA, UI/UX, Embedded C, Guitar) and discover JIIT peers offering what you want to learn.",
      },
    ],
    privacyNote: "Control which badges and social handles appear publicly on your card.",
  },
  {
    id: "leaderboard",
    shortLabel: "Academic Leaderboard",
    title: "Academic & Badges Leaderboard",
    eyebrow: "Academics & Recognition",
    summary:
      "Track semester progress and celebrate campus milestones with an Academic & Badges leaderboard built around student agency—filterable across metrics with instant privacy toggles.",
    highlights: [
      {
        label: "Deep Academic Filters",
        detail:
          "Slice rankings by CGPA, SGPA, individual subjects, semesters, and sub-exams like T1, T2, and End-Sem.",
      },
      {
        label: "Campus Badges Leaderboard",
        detail:
          "Earn recognition badges for academic streaks, skill swaps, and campus participation—purely merit and community based.",
      },
      {
        label: "Hide CGPA or Mask Name Anytime",
        detail:
          "Flip privacy switches in one tap to keep your CGPA hidden or appear with a masked alias on public boards.",
      },
    ],
    privacyNote: "Zero pressure: hide your CGPA or mask your display name anytime.",
  },
  {
    id: "map",
    shortLabel: "Smart Campus Map",
    title: "Smart Campus Map with Ghost Mode",
    eyebrow: "Live Campus Navigation",
    summary:
      "Navigate JIIT with a Google Maps SDK powered campus view featuring verified campus POIs, opt-in friend avatars, instant Ghost Mode, and privacy-first Avoid List proximity alerts.",
    highlights: [
      {
        label: "Campus POIs Built for JIIT",
        detail:
          "Quickly locate ABB-1, ABB-2, JBS, Central Library, OAT, Annapurna Cafeteria, and hostel blocks.",
      },
      {
        label: "Opt-In Friend Avatar Visibility",
        detail:
          "See where close friends are hanging out between lectures—only when both of you explicitly opt in.",
      },
      {
        label: "Ghost Mode & Avoid List Alerts",
        detail:
          "Go invisible in one tap with Ghost Mode, or set private Avoid List proximity alerts without notifying anyone.",
      },
    ],
    privacyNote: "Location sharing is off by default and pauses immediately in Ghost Mode.",
  },
  {
    id: "feed",
    shortLabel: "Campus Feed",
    title: "Randomized Campus Feed",
    eyebrow: "Daily Campus Pulse",
    summary:
      "Catch daily campus updates through photos, short videos, and text posts—powered by randomized discovery so fresh voices from every batch surface fairly.",
    highlights: [
      {
        label: "Photos, Videos & Text Updates",
        detail:
          "Share lecture notes, lab moments, club recaps, mess reviews, or quick campus announcements in one clean stream.",
      },
      {
        label: "Randomized Discovery Feed",
        detail:
          "No engagement-bait cliques—randomized discovery gives every verified JIIT student fair visibility across campus.",
      },
      {
        label: "Focused, Clutter-Free Stream",
        detail:
          "Jump straight into real campus posts and discussions without distracting ephemeral clutter.",
      },
    ],
    privacyNote: "Only verified @mail.jiit.ac.in students can post or interact.",
  },
  {
    id: "events",
    shortLabel: "Campus Events",
    title: "Official & Student-Hosted Campus Events",
    eyebrow: "Hubs, Fests & Meetups",
    summary:
      "Discover official college fests, hub workshops, and student-hosted study jams—complete with organizer engagement and impression analytics built right in.",
    highlights: [
      {
        label: "Official & Student-Hosted Listings",
        detail:
          "Browse verified college society events alongside informal student-hosted hack nights, jam sessions, and sports matches.",
      },
      {
        label: "Organizer Impression Analytics",
        detail:
          "Track live post impressions, detail-page views, RSVPs, and save rates from your organizer dashboard.",
      },
      {
        label: "Instant Campus Reminders",
        detail:
          "Bookmark upcoming workshops and see venue pins linked directly to the Smart Campus Map.",
      },
    ],
    privacyNote: "Event hosts see aggregate reach metrics—never private student location data.",
  },
] as const;

export interface SafetyPillar {
  id: string;
  title: string;
  badge: string;
  description: string;
}

export const SAFETY_PILLARS: readonly SafetyPillar[] = [
  {
    id: "verified-domain",
    title: "Verified @mail.jiit.ac.in Login",
    badge: "Campus-Only Gate",
    description:
      "Sign-in is restricted exclusively to verified @mail.jiit.ac.in student accounts—keeping outsiders and bots out of campus feeds, profiles, and maps.",
  },
  {
    id: "granular-controls",
    title: "Granular Leaderboard & Map Privacy",
    badge: "You Decide What Shows",
    description:
      "Hide your CGPA, mask your name on academic rankings anytime, pick which friends can see your map avatar, and keep a private Avoid List with proximity alerts.",
  },
  {
    id: "ghost-mode",
    title: "One-Tap Ghost Mode",
    badge: "Instant Disappearance",
    description:
      "Need quiet focus in the library or heading back to your hostel? Toggle Ghost Mode once to hide your campus map presence immediately.",
  },
] as const;

export interface InstallStep {
  stepNumber: number;
  title: string;
  description: string;
  hint: string;
}

export const INSTALL_STEPS: readonly InstallStep[] = [
  {
    stepNumber: 1,
    title: "Download APK",
    description:
      "Grab the latest signed J-Tea Android APK (v1.0.0-beta) directly from our download page.",
    hint: "Android 7.0+ (API 24+) • Direct APK",
  },
  {
    stepNumber: 2,
    title: 'Allow "Install unknown apps"',
    description:
      'Open the downloaded APK and grant your browser one-time permission to "Install unknown apps" in Android Settings.',
    hint: "Standard direct-APK step",
  },
  {
    stepNumber: 3,
    title: "Sign in with @mail.jiit.ac.in",
    description:
      "Verify your JIIT student email to unlock your profile, academic leaderboard, smart campus map, and daily feed.",
    hint: "Instant student verification",
  },
] as const;
