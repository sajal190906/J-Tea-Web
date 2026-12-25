import type { Metadata } from "next";
import {
  PolicyLayout,
  type PolicySection,
} from "@/components/legal/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Community guidelines, @mail.jiit.ac.in eligibility, UGC moderation standards, and terms of service for the J-Tea Android campus app.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    type: "website",
    url: "/terms",
    title: "Terms of Service | J-Tea",
    description:
      "Campus community guidelines, verified @mail.jiit.ac.in rules, UGC moderation, and usage terms for J-Tea (com.example.j_tea).",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | J-Tea",
    description:
      "Campus community guidelines, verified @mail.jiit.ac.in rules, UGC moderation, and usage terms for J-Tea (com.example.j_tea).",
  },
};

const TERMS_SECTIONS: readonly PolicySection[] = [
  {
    id: "eligibility",
    title: "JIIT Student Eligibility & Independent Status",
    paragraphs: [
      "J-Tea (Android package ID: com.example.j_tea, supporting Android 7.0+ / API 24+) is a campus social and academic community app built exclusively for verified Jaypee Institute of Information Technology (JIIT) students.",
      "To create or maintain an account, you must sign in and verify ownership of an active @mail.jiit.ac.in email address. J-Tea is an independent, student-built community platform and is not officially affiliated with, operated by, or endorsed by Jaypee Institute of Information Technology.",
    ],
    bullets: [
      "You may hold only one verified account per @mail.jiit.ac.in student email.",
      "Sharing verification credentials, impersonating another student or faculty member, or falsifying campus identity is strictly prohibited.",
    ],
  },
  {
    id: "community-standards",
    title: "Campus Community Standards & Acceptable Use",
    paragraphs: [
      "J-Tea is designed to keep Sector 62 and Sector 128 campus interactions helpful, respectful, and safe. By posting on the Campus Feed, hosting Campus Events, or participating in Skill Swap, you agree to treat fellow students with respect.",
    ],
    bullets: [
      "No harassment, bullying, doxxing, hate speech, non-consensual imagery, or targeted intimidation of any JIIT student or staff member.",
      "No exam cheating facilitation, leaked confidential exam papers, or unauthorized scraping of campus portals.",
      "No spam, automated bots, malware links, or misleading impersonation of official JIIT hubs or college notices.",
    ],
  },
  {
    id: "ugc-moderation",
    title: "User-Generated Content (UGC) & Moderation",
    paragraphs: [
      "You retain ownership of the photos, videos, text posts, Skill Swap descriptions, and event listings you publish on J-Tea. By posting content, you grant J-Tea a limited, non-exclusive license to display and distribute that content within the verified J-Tea community and on public shared profile fallback cards you choose to share.",
      "Every post, comment, event, and profile can be reported in-app or through /help#contact. Our student moderation team reviews reported User-Generated Content promptly and may remove content, restrict features, or suspend accounts that violate these Terms.",
    ],
    bullets: [
      "Severe violations (harassment, illegal content, doxxing, or repeated abuse) may result in immediate permanent account suspension.",
      "You may request a review of a moderation action or remove your own posts at any time inside the app.",
    ],
  },
  {
    id: "academic-leaderboard",
    title: "Academic & Badges Leaderboard",
    paragraphs: [
      "J-Tea's Academic & Badges Leaderboard exists purely for transparent academic benchmarking (CGPA, SGPA, subjects, semesters, and sub-exams) and non-monetary campus recognition badges.",
      "Participation in public display is always configurable: you may hide your CGPA or mask your display name at any time inside Privacy Settings. Attempting to falsify academic records or manipulate badge counts may result in leaderboard removal.",
    ],
  },
  {
    id: "location-and-skill-swap",
    title: "Opt-In Campus Map, Skill Swap & Events",
    paragraphs: [
      "The Smart Campus Map is strictly opt-in. Never use friend visibility or campus event venues to stalk, monitor, or harass any individual. Ghost Mode and the private Avoid List are provided to protect student comfort.",
      "Skill Swap listings and student-hosted Campus Events represent peer-to-peer arrangements between verified students. Please meet in public campus spaces (such as the Central Library, ABB blocks, or Cafeteria) and exercise good judgment.",
    ],
  },
  {
    id: "apk-distribution-changes",
    title: "Direct APK Distribution, Availability & Updates",
    paragraphs: [
      "J-Tea is distributed directly as a signed Android APK for Android 7.0+ (minSdk = 24) via our official /download hub and GitHub Releases. The service is provided on an \"as-is\" and \"as-available\" basis while under active student development.",
      "We may update these Terms of Service as new campus features launch. Material changes will update the \"Last Updated\" date at the top of this page and remain accessible directly from the Android app's Profile and About screens.",
    ],
  },
] as const;

export default function TermsPage() {
  return (
    <PolicyLayout
      badge="Legal • Opened from Web & Android App"
      title="Terms of Service"
      subtitle="Clear, student-friendly rules for using the J-Tea Android app (com.example.j_tea) and web companion across the verified @mail.jiit.ac.in community."
      lastUpdated="December 25, 2026"
      highlights={[
        {
          label: "JIIT Verified Only",
          detail: "Access requires an active @mail.jiit.ac.in student account.",
        },
        {
          label: "Active UGC Moderation",
          detail: "In-app reporting and prompt removal of abusive or unsafe posts.",
        },
        {
          label: "Academic & Badges Only",
          detail: "Rankings and badges are strictly non-monetary campus recognition.",
        },
      ]}
      sections={TERMS_SECTIONS}
      relatedLink={{ label: "Read Privacy Policy", href: "/privacy" }}
    />
  );
}
