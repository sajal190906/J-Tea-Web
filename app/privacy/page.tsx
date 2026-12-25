import type { Metadata } from "next";
import {
  PolicyLayout,
  type PolicySection,
} from "@/components/legal/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How J-Tea handles @mail.jiit.ac.in verification, opt-in campus location sharing with Ghost Mode, no location history hoarding, leaderboard privacy, and UGC moderation.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    type: "website",
    url: "/privacy",
    title: "Privacy Policy | J-Tea",
    description:
      "Learn how J-Tea protects JIIT student privacy: @mail.jiit.ac.in verification, opt-in location sharing, no location history hoarding, Ghost Mode, and UGC moderation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | J-Tea",
    description:
      "Learn how J-Tea protects JIIT student privacy: @mail.jiit.ac.in verification, opt-in location sharing, no location history hoarding, Ghost Mode, and UGC moderation.",
  },
};

const PRIVACY_SECTIONS: readonly PolicySection[] = [
  {
    id: "jiit-verification",
    title: "Verified @mail.jiit.ac.in Account Information",
    paragraphs: [
      "J-Tea (Android package ID: com.example.j_tea, Android 7.0+ / API 24+) verifies every account through an active @mail.jiit.ac.in student email address so the community remains restricted to real JIIT students.",
      "We store only the account details needed to operate your campus profile: your verified @mail.jiit.ac.in email, chosen display name, handle, optional linked social handles, pinned past-exam rank badges, and Skill Swap entries you explicitly add.",
    ],
    bullets: [
      "We never sell student emails, academic records, or personal profiles to third-party advertisers or data brokers.",
      "Your verified email address is used for authentication, security notices, and abuse prevention—not for marketing spam.",
    ],
  },
  {
    id: "opt-in-location",
    title: "Opt-In Location Sharing, Ghost Mode & No Location History Hoarding",
    paragraphs: [
      "Campus location sharing on J-Tea's Smart Campus Map is strictly opt-in and turned OFF by default. You can use the Campus Feed, Skill Swap, Events, and Academic Leaderboard without ever granting location permission.",
      "No location history hoarding: when you explicitly opt in to share your live campus presence with selected friends, J-Tea processes only your current, ephemeral presence state while sharing is active. We do not build historical movement timelines, archive GPS trails, or sell background location logs.",
    ],
    bullets: [
      "Ghost Mode: flip Ghost Mode on in a single tap to pause live avatar visibility on the map immediately.",
      "Opt-in friend visibility: only mutually approved friends can see your campus avatar while Ghost Mode is off.",
      "Private Avoid List proximity alerts: your Avoid List is kept private and is never disclosed to other users.",
    ],
  },
  {
    id: "leaderboard-privacy",
    title: "Granular Academic & Badges Leaderboard Controls",
    paragraphs: [
      "Students control how their academic metrics appear across CGPA, SGPA, subject, semester, and sub-exam leaderboards. You can toggle Hide CGPA or Mask Name at any time directly inside the app's Privacy Settings.",
      "When Hide CGPA is enabled, your numeric score is concealed from public leaderboard views. When Mask Name is enabled, your real name is replaced with a generic masked student alias.",
    ],
  },
  {
    id: "ugc-moderation",
    title: "User-Generated Content (UGC), Events & Moderation",
    paragraphs: [
      "Photos, videos, text posts shared to the Campus Feed, Skill Swap listings, and Campus Events are visible to authenticated @mail.jiit.ac.in students according to your posting settings. Event organizers receive aggregate engagement and impression counts (such as total views and RSVPs) rather than private student location data.",
      "When a post, comment, or profile is reported for safety or policy review, our moderation team accesses the reported content and related audit metadata strictly to investigate the report, enforce community safety, and prevent repeat abuse.",
    ],
  },
  {
    id: "retention-deletion",
    title: "Data Retention, Security & Account Deletion",
    paragraphs: [
      "All network communication between the J-Tea Android app and our servers is encrypted in transit via HTTPS/TLS. We retain account data only while your account remains active or as required to resolve open safety and moderation reports.",
    ],
    bullets: [
      "You can edit or remove profile fields, social links, Skill Swap entries, and feed posts anytime inside the app.",
      "You may request full account and profile data deletion in-app or by emailing support@j-tea.app from your registered @mail.jiit.ac.in address.",
      "Upon confirmed deletion, your active profile, leaderboard visibility, and ephemeral map presence are removed promptly.",
    ],
  },
  {
    id: "policy-updates",
    title: "Policy Updates & Contact",
    paragraphs: [
      "This Privacy Policy is linked directly from J-Tea's Android Profile and About screens. Whenever we make material changes, we will update the \"Last Updated\" date above and note significant privacy changes in our release notes.",
      "For privacy questions, data removal requests, or security disclosures, visit /help#contact or email support@j-tea.app.",
    ],
  },
] as const;

export default function PrivacyPage() {
  return (
    <PolicyLayout
      badge="Privacy • Opened from Web & Android App"
      title="Privacy Policy"
      subtitle="Plain-language explanation of how J-Tea handles @mail.jiit.ac.in verification, opt-in campus location sharing, Ghost Mode, academic privacy toggles, and UGC moderation."
      lastUpdated="December 25, 2026"
      highlights={[
        {
          label: "No Location Hoarding",
          detail: "Opt-in ephemeral map presence only—no stored GPS movement trails.",
        },
        {
          label: "One-Tap Ghost Mode",
          detail: "Hide your live campus map avatar instantly whenever you want.",
        },
        {
          label: "Hide CGPA / Mask Name",
          detail: "Full student control over leaderboard visibility at any time.",
        },
      ]}
      sections={PRIVACY_SECTIONS}
      relatedLink={{ label: "Read Terms of Service", href: "/terms" }}
    />
  );
}
