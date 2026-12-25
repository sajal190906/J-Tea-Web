export type FaqCategory =
  | "All"
  | "JIIT Login"
  | "Privacy & Ghost Mode"
  | "Leaderboard & Badges"
  | "Skill Swap"
  | "Feed & Events"
  | "APK Install";

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  "All",
  "JIIT Login",
  "Privacy & Ghost Mode",
  "Leaderboard & Badges",
  "Skill Swap",
  "Feed & Events",
  "APK Install",
] as const;

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, "All">;
  question: string;
  answer: string;
  keywords: string[];
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "jiit-email-required",
    category: "JIIT Login",
    question: "Why do I need an @mail.jiit.ac.in email to sign in?",
    answer:
      "J-Tea is built exclusively for verified Jaypee Institute of Information Technology (JIIT) students. Requiring an active @mail.jiit.ac.in address ensures that profiles, campus feed updates, Skill Swap listings, and opt-in map features stay campus-only and free of outside spam.",
    keywords: ["email", "login", "domain", "verify", "jiit", "student"],
  },
  {
    id: "verification-email-missing",
    category: "JIIT Login",
    question: "I did not receive my @mail.jiit.ac.in verification code. What should I do?",
    answer:
      "First check your Spam, Junk, or Promotions folders in your JIIT webmail inbox and wait up to 2 minutes for campus mail delivery. Double-check that your address ends strictly in @mail.jiit.ac.in with no trailing spaces, then tap Resend Code inside the app. If it still does not arrive, reach out via Contact & Report below.",
    keywords: ["otp", "code", "inbox", "spam", "sign in", "verification"],
  },
  {
    id: "leaderboard-privacy",
    category: "Leaderboard & Badges",
    question: "Can I hide my CGPA or mask my name on the Academic Leaderboard?",
    answer:
      "Yes. J-Tea gives you full control over how you appear on the Academic & Badges Leaderboard. Open Profile -> Privacy Settings anytime to toggle Hide CGPA (which conceals your numeric GPA/scores) or Mask Name (which replaces your real name with an anonymous student alias). Changes take effect immediately.",
    keywords: ["cgpa", "sgpa", "hide", "mask", "anonymous", "privacy", "ranks"],
  },
  {
    id: "leaderboard-badges-explained",
    category: "Leaderboard & Badges",
    question: "How do the Academic & Badges Leaderboards work?",
    answer:
      "The Academic Leaderboard lets verified JIIT students compare academic milestones filtered by CGPA, SGPA, subjects, semesters, and sub-exams (T1, T2, End-Sem). Alongside it, the Badges Leaderboard celebrates campus achievements such as past-exam rank badges, peer Skill Swap activity, and event participation—strictly as an academic and community recognition system.",
    keywords: ["badges", "t1", "t2", "semester", "subjects", "ranks", "academic"],
  },
  {
    id: "ghost-mode-map",
    category: "Privacy & Ghost Mode",
    question: "How does Ghost Mode work on the Smart Campus Map?",
    answer:
      "Location sharing on the Smart Campus Map is strictly opt-in and off by default. Even when you choose to share your campus presence with selected friends, tapping Ghost Mode hides your avatar from the map immediately. J-Tea only uses live ephemeral presence while active and never hoards your location history.",
    keywords: ["ghost", "map", "location", "invisible", "friends", "tracking", "history"],
  },
  {
    id: "avoid-list-alerts",
    category: "Privacy & Ghost Mode",
    question: "Will anyone know if I add them to my Avoid List?",
    answer:
      "No. Your Avoid List is completely private and never visible to any other student. When enabled alongside campus map permissions, it only gives you a quiet, private proximity alert so you stay in control of your comfort on campus.",
    keywords: ["avoid", "proximity", "alert", "safety", "block", "private"],
  },
  {
    id: "skill-swap-how-it-works",
    category: "Skill Swap",
    question: "How does peer-to-peer Skill Swap work on J-Tea?",
    answer:
      "From your verified profile, add skills you can offer (such as DSA, React, Figma, Embedded C, or Guitar) and skills you want to learn. Other JIIT students can discover your listing in the Skill Swap directory, view your linked social handles or shared profile card, and connect for peer study or mentorship swaps.",
    keywords: ["skill", "swap", "learn", "teach", "mentor", "directory", "profile"],
  },
  {
    id: "profile-sharing-links",
    category: "Skill Swap",
    question: "What happens when someone opens my shared J-Tea profile link?",
    answer:
      "Profile links follow the format https://<domain>/u/<username>. On Android devices with J-Tea installed (package com.example.j_tea), Android App Links open your profile directly inside the app. On desktop or devices without J-Tea installed, visitors see a clean web fallback card with buttons to open in the app or download the APK.",
    keywords: ["share", "link", "url", "deep link", "profile", "username"],
  },
  {
    id: "campus-feed-discovery",
    category: "Feed & Events",
    question: "How does the Campus Feed work on J-Tea?",
    answer:
      "The Campus Feed lets verified @mail.jiit.ac.in students share photos, videos, and text posts in one focused stream. Posts surface through randomized campus discovery so updates from every batch get fair visibility without engagement-bait cliques or distracting ephemeral clutter.",
    keywords: ["feed", "posts", "photos", "videos", "text", "randomized", "discovery"],
  },
  {
    id: "campus-events-analytics",
    category: "Feed & Events",
    question: "Can students host events and view engagement analytics?",
    answer:
      "Yes. J-Tea highlights both official college society events and student-hosted workshops, hack nights, or study jams. Event organizers receive aggregate engagement and impression analytics—such as total views, RSVPs, and saves—without ever exposing private student location data.",
    keywords: ["events", "official", "student", "hosted", "rsvp", "analytics", "impressions", "engagement"],
  },
  {
    id: "apk-unknown-apps",
    category: "APK Install",
    question: 'Android asks me to allow "Install unknown apps". Is the J-Tea APK safe?',
    answer:
      'Yes. Because J-Tea is distributed directly as a signed Android APK rather than through the Play Store, Android requires a one-time "Allow from this source" permission for your browser or Files app. Always download strictly from the official /download page or our GitHub Releases repository, and you can verify the SHA-256 checksum listed on /download before installing.',
    keywords: ["unknown apps", "sideload", "safe", "sha256", "checksum", "browser"],
  },
  {
    id: "apk-min-sdk-parse-error",
    category: "APK Install",
    question: 'I got "App not installed" or a package parsing error. How do I fix it?',
    answer:
      "Check three things: (1) Your device must run Android 7.0 (Nougat, API 24 / minSdk = 24) or higher. (2) Ensure you have at least 100 MB of free storage and re-download the APK if the download was interrupted. (3) If you previously installed an unsigned debug build of com.example.j_tea, uninstall the old test build first before installing the signed beta release.",
    keywords: ["parse error", "not installed", "minsdk", "android 7", "api 24", "update"],
  },
  {
    id: "report-content-abuse",
    category: "Privacy & Ghost Mode",
    question: "How do I report inappropriate posts, harassment, or fake accounts?",
    answer:
      "Every post, comment, event, and profile inside J-Tea includes an in-app Report option that routes directly to campus moderation review. You can also submit a report or account removal request through the Contact & Report section below.",
    keywords: ["report", "abuse", "moderation", "harassment", "ugc", "delete"],
  },
] as const;
