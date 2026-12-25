"use client";

import {
  AtSign,
  Award,
  BarChart3,
  BellRing,
  Bookmark,
  Calendar,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  Film,
  Ghost,
  Globe,
  Heart,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Repeat2,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Shuffle,
  SlidersHorizontal,
  Trophy,
  UserCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import type { FeatureModuleId } from "./data";

function ProfileSkillSwapPreview() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="space-y-4">
      {/* Verified Student Profile Card */}
      <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand font-display text-base font-bold text-brand-foreground">
              RV
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <p className="font-display text-base font-bold text-foreground">
                  Rohan Verma
                </p>
                <ShieldCheck
                  className="size-4 text-brand"
                  aria-hidden="true"
                />
              </div>
              <p className="font-mono text-xs text-muted">
                231031xx@mail.jiit.ac.in • CSE Sem 5
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label={copied ? "Profile link copied" : "Share profile card"}
            onClick={() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand cursor-pointer"
          >
            <Share2 className="size-3.5" aria-hidden="true" />
            <span aria-live="polite">{copied ? "Link Copied!" : "Share Card"}</span>
          </button>
        </div>

        {/* Customizable Past-Exam Rank Badges */}
        <div className="mt-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Pinned Past-Exam Badges
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
              <Award className="size-3.5" aria-hidden="true" />
              Sem 4 Top 3%
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground">
              <Trophy className="size-3.5 text-brand" aria-hidden="true" />
              DSA T2 #4
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground">
              <CheckCircle2 className="size-3.5 text-brand" aria-hidden="true" />
              DBMS Lab Ace
            </span>
          </div>
        </div>

        {/* Linked Social Handles */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3.5 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-surface px-2.5 py-1 font-medium text-foreground">
            <Code2 className="size-3.5 text-brand" aria-hidden="true" />
            github/rohan-dev
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-surface px-2.5 py-1 font-medium text-foreground">
            <AtSign className="size-3.5 text-action" aria-hidden="true" />
            in/rohanverma
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-surface px-2.5 py-1 font-medium text-foreground">
            <Globe className="size-3.5 text-brand" aria-hidden="true" />
            j-tea.app/u/rohan
          </span>
        </div>
      </div>

      {/* Peer-to-Peer Skill Swap Directory */}
      <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Repeat2 className="size-4 text-brand" aria-hidden="true" />
            <p className="font-display text-sm font-bold text-foreground">
              Skill Swap Directory
            </p>
          </div>
          <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand">
            34 active swaps
          </span>
        </div>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-brand">
              Offering
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              React, Next.js &amp; DSA Prep
            </p>
            <p className="mt-0.5 text-xs text-muted">
              1-on-1 library sessions or PR reviews
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-action">
              Looking to Learn
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              Figma Prototyping &amp; Guitar
            </p>
            <p className="mt-0.5 text-xs text-muted">
              3 JIIT matches available this week
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

type BoardFilter = "CGPA" | "SGPA" | "Subjects" | "Sub-Exams" | "Badges";

const BOARD_FILTERS: BoardFilter[] = [
  "CGPA",
  "SGPA",
  "Subjects",
  "Sub-Exams",
  "Badges",
];

const BOARD_DATA: Record<
  BoardFilter,
  {
    subtitle: string;
    rows: {
      rank: number;
      name: string;
      masked: string;
      branch: string;
      metric: string;
      badge: string;
      isYou?: boolean;
    }[];
  }
> = {
  CGPA: {
    subtitle: "Batch 2027 • Overall CGPA",
    rows: [
      { rank: 1, name: "Ananya Gupta", masked: "Student #102", branch: "CSE", metric: "9.64 CGPA", badge: "Dean's List" },
      { rank: 2, name: "Pranav Joshi", masked: "Student #249", branch: "IT", metric: "9.51 CGPA", badge: "4x Sem Streak", isYou: true },
      { rank: 3, name: "Ishita Nair", masked: "Student #318", branch: "ECE", metric: "9.42 CGPA", badge: "Lab Mentor" },
    ],
  },
  SGPA: {
    subtitle: "Odd Semester 2026 • SGPA",
    rows: [
      { rank: 1, name: "Siddharth Rao", masked: "Student #087", branch: "CSE", metric: "9.80 SGPA", badge: "Sem Topper" },
      { rank: 2, name: "Pranav Joshi", masked: "Student #249", branch: "IT", metric: "9.60 SGPA", badge: "Rising Graph", isYou: true },
      { rank: 3, name: "Neha Tiwari", masked: "Student #512", branch: "CSE", metric: "9.45 SGPA", badge: "Top 5%" },
    ],
  },
  Subjects: {
    subtitle: "Algorithms & Problem Solving",
    rows: [
      { rank: 1, name: "Kunal Sharma", masked: "Student #194", branch: "CSE", metric: "96 / 100", badge: "Algo Ace" },
      { rank: 2, name: "Pranav Joshi", masked: "Student #249", branch: "IT", metric: "92 / 100", badge: "Consistent", isYou: true },
      { rank: 3, name: "Meera Kapoor", masked: "Student #610", branch: "CSE", metric: "91 / 100", badge: "Peer Tutor" },
    ],
  },
  "Sub-Exams": {
    subtitle: "T2 Operating Systems",
    rows: [
      { rank: 1, name: "Raghav Bansal", masked: "Student #404", branch: "CSE", metric: "20 / 20", badge: "Perfect T2" },
      { rank: 2, name: "Pranav Joshi", masked: "Student #249", branch: "IT", metric: "19 / 20", badge: "OS Sharp", isYou: true },
      { rank: 3, name: "Tanvi Garg", masked: "Student #731", branch: "ECE", metric: "18.5 / 20", badge: "Top 2%" },
    ],
  },
  Badges: {
    subtitle: "Campus Recognition Badges",
    rows: [
      { rank: 1, name: "Diya Malhotra", masked: "Student #115", branch: "CSE", metric: "14 Badges", badge: "Skill Swapper" },
      { rank: 2, name: "Pranav Joshi", masked: "Student #249", branch: "IT", metric: "12 Badges", badge: "Campus Guide", isYou: true },
      { rank: 3, name: "Arjun Sinha", masked: "Student #890", branch: "Biotech", metric: "11 Badges", badge: "Event Host" },
    ],
  },
};

function AcademicLeaderboardPreview() {
  const [filter, setFilter] = useState<BoardFilter>("CGPA");
  const [hideCgpa, setHideCgpa] = useState(false);
  const [maskName, setMaskName] = useState(false);

  const activeBoard = BOARD_DATA[filter];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <SlidersHorizontal
              className="size-4 text-brand"
              aria-hidden="true"
            />
            <p className="font-display text-sm font-bold text-foreground">
              Academic &amp; Badges Board
            </p>
          </div>
          <span className="text-xs font-medium text-muted">
            {activeBoard.subtitle}
          </span>
        </div>

        {/* Filter Chips */}
        <div
          className="mt-3 flex flex-wrap gap-1.5"
          role="group"
          aria-label="Leaderboard metric filters"
        >
          {BOARD_FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item)}
                className={`min-h-8 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-surface text-muted hover:border-brand/40 hover:text-foreground"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* Leaderboard Rows */}
        <div className="mt-4 space-y-2">
          {activeBoard.rows.map((row) => {
            const displayName =
              row.isYou && maskName ? `${row.masked} (Masked)` : row.name;
            const displayMetric =
              row.isYou && hideCgpa && filter !== "Badges"
                ? "Hidden by you"
                : row.metric;

            return (
              <div
                key={row.rank}
                className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                  row.isYou
                    ? "border-brand/40 bg-brand-soft/60"
                    : "border-border bg-surface"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      row.rank === 1
                        ? "bg-brand text-brand-foreground"
                        : "bg-card text-foreground border border-border"
                    }`}
                  >
                    #{row.rank}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {displayName}{" "}
                      {row.isYou && (
                        <span className="ml-1 rounded bg-brand/15 px-1.5 py-0.5 text-[10px] font-bold text-brand">
                          You
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-muted">
                      {row.branch} • {row.badge}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-semibold text-foreground">
                  {displayMetric}
                </span>
              </div>
            );
          })}
        </div>

        {/* Interactive Privacy Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5">
          <span className="text-xs font-semibold text-foreground">
            Try live privacy controls:
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={hideCgpa}
              onClick={() => setHideCgpa((prev) => !prev)}
              className={`inline-flex min-h-8 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                hideCgpa
                  ? "border-brand bg-brand-soft text-brand"
                  : "border-border bg-surface text-foreground hover:border-brand/40"
              }`}
            >
              {hideCgpa ? (
                <EyeOff className="size-3.5" aria-hidden="true" />
              ) : (
                <Eye className="size-3.5" aria-hidden="true" />
              )}
              <span>{hideCgpa ? "CGPA Hidden" : "Hide CGPA"}</span>
            </button>

            <button
              type="button"
              aria-pressed={maskName}
              onClick={() => setMaskName((prev) => !prev)}
              className={`inline-flex min-h-8 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                maskName
                  ? "border-brand bg-brand-soft text-brand"
                  : "border-border bg-surface text-foreground hover:border-brand/40"
              }`}
            >
              <UserCheck className="size-3.5" aria-hidden="true" />
              <span>{maskName ? "Name Masked" : "Mask Name"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SmartCampusMapPreview() {
  const [ghostMode, setGhostMode] = useState(false);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-brand" aria-hidden="true" />
            <p className="font-display text-sm font-bold text-foreground">
              JIIT Sector 62 • Google Maps SDK
            </p>
          </div>

          <button
            type="button"
            aria-pressed={ghostMode}
            onClick={() => setGhostMode((prev) => !prev)}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              ghostMode
                ? "border-brand bg-brand text-brand-foreground"
                : "border-border bg-surface text-foreground hover:border-brand/50"
            }`}
          >
            <Ghost className="size-3.5" aria-hidden="true" />
            <span>{ghostMode ? "Ghost Mode: ON" : "Toggle Ghost Mode"}</span>
          </button>
        </div>

        {/* Stylized Interactive Campus Map Canvas */}
        <div className="relative mt-4 h-56 overflow-hidden rounded-xl border border-border bg-surface">
          <svg
            viewBox="0 0 420 220"
            preserveAspectRatio="none"
            className="h-full w-full text-border"
            aria-hidden="true"
          >
            {/* Campus Grid Roads */}
            <path
              d="M0 64 H420 M0 156 H420 M112 0 V220 M280 0 V220"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            {/* Campus Building Footprints */}
            <rect
              x="24"
              y="22"
              width="74"
              height="32"
              rx="8"
              className="fill-brand/15 stroke-brand/45"
            />
            <rect
              x="132"
              y="84"
              width="126"
              height="52"
              rx="10"
              className="fill-brand/15 stroke-brand/45"
            />
            <rect
              x="300"
              y="24"
              width="94"
              height="34"
              rx="8"
              className="fill-action/15 stroke-action/40"
            />
            <rect
              x="300"
              y="168"
              width="96"
              height="34"
              rx="8"
              className="fill-brand/10 stroke-brand/35"
            />
          </svg>

          {/* Campus POIs */}
          <span className="absolute top-[10%] left-[6%] rounded-md border border-border bg-card/95 px-2 py-0.5 text-[11px] font-bold text-foreground shadow-xs">
            ABB-1
          </span>
          <span className="absolute top-[42%] left-[34%] rounded-md border border-border bg-card/95 px-2 py-0.5 text-[11px] font-bold text-foreground shadow-xs">
            Central Library
          </span>
          <span className="absolute top-[10%] right-[7%] rounded-md border border-border bg-card/95 px-2 py-0.5 text-[11px] font-bold text-foreground shadow-xs">
            OAT &amp; JBS
          </span>
          <span className="absolute right-[6%] bottom-[8%] rounded-md border border-border bg-card/95 px-2 py-0.5 text-[11px] font-bold text-foreground shadow-xs">
            Cafeteria
          </span>

          {/* Opt-In Friend Avatars */}
          <div className="absolute bottom-[10%] left-[6%] flex items-center gap-1.5 rounded-full border border-brand bg-card px-2.5 py-1 shadow-sm">
            <span className="flex size-5 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-brand-foreground">
              SK
            </span>
            <span className="text-[11px] font-semibold text-foreground">
              Sanya • Opt-In
            </span>
          </div>

          {/* User Presence Pin */}
          <div className="absolute top-[56%] right-[6%] flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 shadow-sm">
            {ghostMode ? (
              <>
                <EyeOff className="size-3.5 text-brand" aria-hidden="true" />
                <span className="text-[11px] font-semibold text-brand">
                  Hidden on Map
                </span>
              </>
            ) : (
              <>
                <span className="size-2.5 rounded-full bg-action" />
                <span className="text-[11px] font-semibold text-foreground">
                  You • Friends Only
                </span>
              </>
            )}
          </div>
        </div>

        {/* Privacy-First Avoid List Alert Strip */}
        <div className="mt-3.5 flex items-start gap-3 rounded-xl border border-alert/30 bg-alert/8 p-3">
          <ShieldAlert
            className="mt-0.5 size-4 shrink-0 text-alert"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold text-foreground">
              Avoid List Proximity Alert (Private)
            </p>
            <p className="mt-0.5 text-xs text-muted">
              Optional silent alert when someone on your private Avoid List is
              nearby—never reveals your list or notifies anyone else.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CampusFeedPreview() {
  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Shuffle className="size-4 text-brand" aria-hidden="true" />
          <span className="text-xs font-semibold text-foreground">
            Randomized Campus Discovery
          </span>
        </div>
        <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand">
          Photos • Videos • Text
        </span>
      </div>

      {/* Photo + Video Mixed Post Cards */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">
              VD
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Varun Deshmukh
              </p>
              <p className="text-[11px] text-muted">
                Sector 62 • Verified Student • 18m ago
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-muted">
            <ImageIcon className="size-3" aria-hidden="true" />
            Photo
          </span>
        </div>

        <div className="mt-3 flex h-32 items-end justify-between rounded-xl bg-gradient-to-br from-[#1b5e20] via-[#2e7d32] to-[#1f5c24] p-3.5 text-white">
          <div>
            <p className="font-display text-sm font-bold">
              Post-Lab Sunset over ABB-2
            </p>
            <p className="text-xs text-white/90">
              Compiled clean OS notes for anyone prepping for T2!
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-4 text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-1 text-alert">
            <Heart className="size-3.5 fill-current" aria-hidden="true" />
            84
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="size-3.5" aria-hidden="true" />
            19 comments
          </span>
          <span className="ml-auto inline-flex items-center gap-1 text-brand">
            <Bookmark className="size-3.5" aria-hidden="true" />
            Saved 27
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-foreground">
            Priya Menon{" "}
            <span className="font-normal text-muted">• Robotics Hub</span>
          </p>
          <span className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-muted">
            <Film className="size-3" aria-hidden="true" />
            Short Clip
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          Quick 20-second demo of our line-follower bot calibration before
          tomorrow&apos;s showcase at JBS atrium. Drop by if you want to test it!
        </p>
      </div>
    </div>
  );
}

function CampusEventsPreview() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">
            <Calendar className="size-3.5" aria-hidden="true" />
            Official College Event
          </span>
          <span className="text-xs font-medium text-muted">
            LT-4, ABB-1 • Sat 4:00 PM
          </span>
        </div>

        <h4 className="mt-3 font-display text-lg font-bold text-foreground">
          JIIT Hack &amp; Build Weekend &apos;26
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          24-hour student build sprint with live team matching, mentor hours,
          and map-pinned seminar halls.
        </p>

        {/* Organizer Engagement & Impression Analytics */}
        <div className="mt-4 rounded-xl border border-border bg-surface p-3.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <BarChart3 className="size-3.5 text-brand" aria-hidden="true" />
              Organizer Analytics
            </span>
            <span className="text-[11px] font-semibold text-brand">
              +34% reach today
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="font-display text-base font-bold text-foreground">
                2,840
              </p>
              <p className="text-[11px] text-muted">Impressions</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="font-display text-base font-bold text-brand">412</p>
              <p className="text-[11px] text-muted">RSVPs</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="font-display text-base font-bold text-foreground">
                21.4%
              </p>
              <p className="text-[11px] text-muted">Engagement</p>
            </div>
          </div>

          {/* Simple high-contrast CSS bar indicator */}
          <div className="mt-3 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-muted">
              <span>Campus Feed Discovery Reach</span>
              <span className="font-semibold text-foreground">78%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-border/70">
              <div className="h-full w-[78%] rounded-full bg-brand" />
            </div>
          </div>
        </div>
      </div>

      {/* Student-Hosted Event Strip */}
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Users className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold text-foreground">
              Student-Hosted: DSA Mock Interview Circle
            </p>
            <p className="text-[11px] text-muted">
              Library Mezzanine • 54 interested • Hosted by Sem 7 Seniors
            </p>
          </div>
        </div>
        <BellRing className="size-4 shrink-0 text-brand" aria-hidden="true" />
      </div>
    </div>
  );
}

export function ModulePreview({ moduleId }: { moduleId: FeatureModuleId }) {
  switch (moduleId) {
    case "profile":
      return <ProfileSkillSwapPreview />;
    case "leaderboard":
      return <AcademicLeaderboardPreview />;
    case "map":
      return <SmartCampusMapPreview />;
    case "feed":
      return <CampusFeedPreview />;
    case "events":
      return <CampusEventsPreview />;
  }
}
