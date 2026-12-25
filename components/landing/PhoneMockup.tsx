"use client";

import {
  Award,
  Calendar,
  EyeOff,
  Ghost,
  Heart,
  MapPin,
  MessageCircle,
  Newspaper,
  Repeat2,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { useId, useRef, useState } from "react";

type PhoneTab = "feed" | "map" | "ranks" | "events" | "profile";

const PHONE_NAV: { id: PhoneTab; label: string; icon: typeof Newspaper }[] = [
  { id: "feed", label: "Feed", icon: Newspaper },
  { id: "map", label: "Map", icon: MapPin },
  { id: "ranks", label: "Ranks", icon: Award },
  { id: "events", label: "Events", icon: Calendar },
  { id: "profile", label: "Me", icon: User },
];

export function PhoneMockup() {
  const [activeTab, setActiveTab] = useState<PhoneTab>("feed");
  const [ghostMode, setGhostMode] = useState(false);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % PHONE_NAV.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + PHONE_NAV.length) % PHONE_NAV.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = PHONE_NAV.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      setActiveTab(PHONE_NAV[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[330px] sm:max-w-[350px]">
      {/* Subtle adaptive Tea Green ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(circle_at_50%_40%,color-mix(in_oklab,var(--brand-accent)_22%,transparent),transparent_70%)]"
      />

      {/* Interactive Device Frame */}
      <div className="landing-phone-frame rounded-[2.6rem] border-[6px] border-foreground/15 bg-card p-2.5 shadow-2xl dark:border-white/15">
        <div className="flex h-[560px] flex-col overflow-hidden rounded-[2rem] border border-border bg-canvas">
          {/* Android Status Bar + Camera Punch-Hole */}
          <div className="flex items-center justify-between bg-surface px-5 pt-2.5 pb-2 text-[11px] font-semibold text-foreground">
            <span>9:41</span>
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 rounded-full bg-foreground/20 ring-2 ring-border"
            />
            <span className="flex items-center gap-1 text-[10px] text-muted">
              <span>5G</span>
              <span className="inline-block h-2.5 w-4 rounded-[3px] border border-foreground/40 p-[1.5px]">
                <span className="block h-full w-3/4 rounded-[1px] bg-brand" />
              </span>
            </span>
          </div>

          {/* App Top Bar */}
          <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="flex size-6 items-center justify-center rounded-lg bg-brand text-[11px] font-bold text-brand-foreground">
                JT
              </span>
              <div>
                <p className="font-display text-xs font-bold leading-none text-foreground">
                  J-Tea
                </p>
                <p className="mt-0.5 text-[10px] leading-none text-muted">
                  JIIT Sector 62 • Verified
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-brand/30 bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand">
              <ShieldCheck className="size-3" aria-hidden="true" />
              <span>@mail.jiit</span>
            </span>
          </div>

          {/* Dynamic App Viewport */}
          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeTab}`}
            className="flex-1 overflow-y-auto px-3.5 py-3"
          >
            {activeTab === "feed" && (
              <div className="landing-panel-animate space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-foreground">
                    Campus Feed
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand">
                    <Sparkles className="size-2.5" aria-hidden="true" />
                    Randomized
                  </span>
                </div>

                {/* Photo Post Card */}
                <div className="rounded-xl border border-border bg-card p-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex size-6 items-center justify-center rounded-full bg-brand-soft text-[10px] font-bold text-brand">
                        AK
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold leading-tight text-foreground">
                          Aarav K.{" "}
                          <span className="font-normal text-muted">• B.Tech CSE</span>
                        </p>
                        <p className="text-[9px] text-muted">ABB-1 • 12m ago</p>
                      </div>
                    </div>
                    <span className="rounded bg-surface px-1.5 py-0.5 text-[9px] font-medium text-muted">
                      Photo
                    </span>
                  </div>
                  <div className="mt-2 flex h-24 items-end rounded-lg bg-gradient-to-br from-[#1b5e20] via-tea-green to-[#2e7d32] p-2.5 text-white">
                    <span className="rounded-md bg-black/55 px-2 py-0.5 text-[10px] font-medium backdrop-blur-xs">
                      Evening tea &amp; DSA sprint near OAT
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] leading-snug text-foreground">
                    Anyone up for Graph DP practice before T2? Group at Library
                    2nd floor.
                  </p>
                  <div className="mt-2 flex items-center gap-3 text-[10px] text-muted">
                    <span className="inline-flex items-center gap-1 text-alert font-medium">
                      <Heart className="size-3 fill-current" aria-hidden="true" />
                      42
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="size-3" aria-hidden="true" />
                      11 replies
                    </span>
                  </div>
                </div>

                {/* Text Update Card */}
                <div className="rounded-xl border border-border bg-card p-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-semibold text-foreground">
                      Riya Sharma{" "}
                      <span className="font-normal text-muted">• ECE &apos;27</span>
                    </p>
                    <span className="rounded bg-brand-soft px-1.5 py-0.5 text-[9px] font-semibold text-brand">
                      Skill Swap
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-muted">
                    Offering <span className="font-medium text-foreground">Figma UI reviews</span>{" "}
                    in exchange for{" "}
                    <span className="font-medium text-foreground">Verilog lab help</span>{" "}
                    this week!
                  </p>
                </div>
              </div>
            )}

            {activeTab === "map" && (
              <div className="landing-panel-animate space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-foreground">
                    Smart Campus Map
                  </span>
                  <button
                    type="button"
                    onClick={() => setGhostMode((prev) => !prev)}
                    aria-pressed={ghostMode}
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors cursor-pointer ${
                      ghostMode
                        ? "border-brand bg-brand text-brand-foreground"
                        : "border-border bg-surface text-foreground hover:border-brand/50"
                    }`}
                  >
                    <Ghost className="size-3" aria-hidden="true" />
                    <span>{ghostMode ? "Ghost On" : "Ghost Off"}</span>
                  </button>
                </div>

                {/* Stylized JIIT Map Viewport */}
                <div className="relative h-44 overflow-hidden rounded-xl border border-border bg-surface p-3">
                  {/* Campus paths */}
                  <svg
                    viewBox="0 0 260 160"
                    className="absolute inset-0 h-full w-full text-border"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 55 H260 M0 115 H260 M75 0 V160 M185 0 V160"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <rect
                      x="22"
                      y="18"
                      width="44"
                      height="26"
                      rx="6"
                      className="fill-brand/15 stroke-brand/40"
                    />
                    <rect
                      x="100"
                      y="68"
                      width="66"
                      height="34"
                      rx="8"
                      className="fill-brand/15 stroke-brand/40"
                    />
                    <rect
                      x="196"
                      y="22"
                      width="48"
                      height="28"
                      rx="6"
                      className="fill-action/15 stroke-action/40"
                    />
                  </svg>

                  {/* POI Labels */}
                  <span className="absolute top-[10%] left-[8%] rounded bg-card/95 px-1.5 py-0.5 text-[9px] font-bold text-foreground shadow-xs">
                    ABB-1
                  </span>
                  <span className="absolute top-[44%] left-[35%] rounded bg-card/95 px-1.5 py-0.5 text-[9px] font-bold text-foreground shadow-xs">
                    Central Library
                  </span>
                  <span className="absolute top-[12%] right-[8%] rounded bg-card/95 px-1.5 py-0.5 text-[9px] font-bold text-foreground shadow-xs">
                    OAT
                  </span>

                  {/* Opt-in Friend Pin */}
                  <div className="absolute bottom-4 left-3 flex items-center gap-1 rounded-full border border-brand bg-card px-2 py-0.5 shadow-sm">
                    <span className="size-2 rounded-full bg-brand" />
                    <span className="text-[9px] font-semibold text-foreground">
                      Dev • Cafe
                    </span>
                  </div>

                  {/* Self Pin / Ghost indicator */}
                  <div className="absolute right-3 bottom-4 flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 shadow-sm">
                    {ghostMode ? (
                      <>
                        <EyeOff className="size-2.5 text-brand" aria-hidden="true" />
                        <span className="text-[9px] font-semibold text-brand">
                          You (Hidden)
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="size-2 rounded-full bg-action" />
                        <span className="text-[9px] font-semibold text-foreground">
                          You (Opt-In)
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-2.5 text-[10px]">
                  <p className="font-semibold text-foreground">
                    Avoid List Proximity Guard
                  </p>
                  <p className="mt-0.5 text-muted">
                    Silent on-device alert active • Zero notifications sent to
                    others.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "ranks" && (
              <div className="landing-panel-animate space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-foreground">
                    Academic &amp; Badges
                  </span>
                  <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand">
                    Sem 5 • CGPA
                  </span>
                </div>

                <div className="space-y-1.5">
                  {[
                    { rank: "#1", name: "Ananya Verma", score: "9.62 CGPA", badge: "T1 Topper" },
                    { rank: "#2", name: "Student #418 (Masked)", score: "9.48 CGPA", badge: "DSA Mentor" },
                    { rank: "#3", name: "Kabir Mehta", score: "CGPA Hidden", badge: "5x Badges" },
                  ].map((row) => (
                    <div
                      key={row.rank}
                      className="flex items-center justify-between rounded-xl border border-border bg-card px-2.5 py-2"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex size-6 items-center justify-center rounded-lg bg-brand-soft text-[10px] font-bold text-brand">
                          {row.rank}
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold text-foreground">
                            {row.name}
                          </p>
                          <p className="text-[9px] text-muted">{row.badge}</p>
                        </div>
                      </div>
                      <span className="rounded-md bg-surface px-2 py-0.5 text-[10px] font-semibold text-foreground">
                        {row.score}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-brand/25 bg-brand-soft/60 p-2.5 text-[10px] text-foreground">
                  <span className="font-semibold text-brand">Privacy First:</span>{" "}
                  Hide CGPA or mask your name anytime from Settings.
                </div>
              </div>
            )}

            {activeTab === "events" && (
              <div className="landing-panel-animate space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-foreground">
                    Campus Events
                  </span>
                  <span className="text-[10px] font-medium text-brand">
                    Official &amp; Student
                  </span>
                </div>

                <div className="rounded-xl border border-border bg-card p-3">
                  <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-semibold text-brand">
                    Official Hub Event
                  </span>
                  <p className="mt-1.5 text-xs font-bold text-foreground">
                    JIIT Open Source Sprint &apos;26
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted">
                    Sat, 4:00 PM • LT-4, ABB-1
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5 border-t border-border pt-2 text-center">
                    <div className="rounded-lg bg-surface p-1.5">
                      <p className="text-[11px] font-bold text-foreground">1.4k</p>
                      <p className="text-[9px] text-muted">Impressions</p>
                    </div>
                    <div className="rounded-lg bg-surface p-1.5">
                      <p className="text-[11px] font-bold text-brand">218</p>
                      <p className="text-[9px] text-muted">RSVPs</p>
                    </div>
                    <div className="rounded-lg bg-surface p-1.5">
                      <p className="text-[11px] font-bold text-foreground">18%</p>
                      <p className="text-[9px] text-muted">Engagement</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-2.5">
                  <span className="rounded-full bg-surface px-2 py-0.5 text-[9px] font-semibold text-muted">
                    Student-Hosted
                  </span>
                  <p className="mt-1 text-[11px] font-semibold text-foreground">
                    Late-Evening Acoustic Jam @ OAT
                  </p>
                  <p className="text-[10px] text-muted">Tonight, 7:30 PM • 46 going</p>
                </div>
              </div>
            )}

            {activeTab === "profile" && (
              <div className="landing-panel-animate space-y-2.5">
                <div className="rounded-xl border border-border bg-card p-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-10 items-center justify-center rounded-full bg-brand text-xs font-bold text-brand-foreground">
                      MS
                    </span>
                    <div>
                      <p className="text-xs font-bold text-foreground">
                        Mehak Singh
                      </p>
                      <p className="text-[10px] text-brand font-medium">
                        22103xxx@mail.jiit.ac.in
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-semibold text-brand">
                      OS Top 5%
                    </span>
                    <span className="rounded-full bg-surface px-2 py-0.5 text-[9px] font-medium text-foreground border border-border">
                      Sem 4 Rank #8
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-2.5">
                  <p className="flex items-center gap-1 text-[10px] font-semibold text-foreground">
                    <Repeat2 className="size-3 text-brand" aria-hidden="true" />
                    <span>Skill Swap Active</span>
                  </p>
                  <div className="mt-1.5 space-y-1 text-[10px]">
                    <p className="text-muted">
                      Offering:{" "}
                      <span className="font-medium text-foreground">
                        Kotlin &amp; Jetpack Compose
                      </span>
                    </p>
                    <p className="text-muted">
                      Seeking:{" "}
                      <span className="font-medium text-foreground">
                        System Design Mock Interviews
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Bottom Navigation inside Phone */}
          <div
            role="tablist"
            aria-label="Preview J-Tea app screens"
            className="grid grid-cols-5 border-t border-border bg-surface px-1.5 py-1.5"
          >
            {PHONE_NAV.map((item, index) => {
              const Icon = item.icon;
              const selected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`${baseId}-tab-${item.id}`}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTab(item.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`flex min-h-10 flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium transition-colors cursor-pointer ${
                    selected
                      ? "bg-brand-soft text-brand font-semibold"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle caption hinting interactivity */}
      <p className="mt-3 text-center text-xs text-muted">
        Tap the bottom tabs inside the preview to explore J-Tea screens
      </p>
    </div>
  );
}
