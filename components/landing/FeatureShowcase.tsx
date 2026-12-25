"use client";

import {
  Award,
  Calendar,
  Check,
  Lock,
  MapPin,
  Newspaper,
  UserCheck,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { FEATURE_MODULES, type FeatureModuleId } from "./data";
import { ModulePreview } from "./ModulePreviews";

const MODULE_ICONS: Record<FeatureModuleId, typeof UserCheck> = {
  profile: UserCheck,
  leaderboard: Award,
  map: MapPin,
  feed: Newspaper,
  events: Calendar,
};

export function FeatureShowcase() {
  const [selectedId, setSelectedId] = useState<FeatureModuleId>("profile");
  const baseId = useId();
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Fallback scroll edge fade hints when CSS scroll-driven animation-timeline is unsupported
  useEffect(() => {
    const scroller = tablistRef.current;
    if (!scroller) return;
    if (
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "scroll(self inline)")
    ) {
      return;
    }

    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === first) {
            scroller.classList.toggle(
              "has-more-start",
              entry.intersectionRatio < 1
            );
          } else if (entry.target === last) {
            scroller.classList.toggle(
              "has-more-end",
              entry.intersectionRatio < 1
            );
          }
        }
      },
      { root: scroller, threshold: 1, rootMargin: "1px" }
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  // Sync tab selection if browser find-in-page reveals a hidden="until-found" panel
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    FEATURE_MODULES.forEach((mod, index) => {
      const panelEl = panelRefs.current[index];
      if (!panelEl) return;

      const handleBeforeMatch = () => {
        setSelectedId(mod.id);
      };

      panelEl.addEventListener("beforematch", handleBeforeMatch);
      cleanups.push(() =>
        panelEl.removeEventListener("beforematch", handleBeforeMatch)
      );
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const selectByIndex = (index: number, moveFocus: boolean) => {
    const targetMod = FEATURE_MODULES[index];
    if (!targetMod) return;
    setSelectedId(targetMod.id);

    const tabEl = tabRefs.current[index];
    if (tabEl) {
      if (moveFocus) {
        tabEl.focus();
      }
      tabEl.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = FEATURE_MODULES.length;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectByIndex((index + 1) % count, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectByIndex((index - 1 + count) % count, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectByIndex(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectByIndex(count - 1, true);
    }
  };

  return (
    <section
      id="features"
      className="scroll-mt-20 border-b border-border bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            5 Core Campus Modules
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything built around life at JIIT.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Switch through each module below to see how J-Tea brings verified
            profiles, Academic &amp; Badges leaderboards, smart maps, daily
            updates, and events together—without sacrificing student privacy.
          </p>
        </div>

        {/* Single-Row Horizontally Scrollable Accessible Tablist */}
        <div className="mt-10 border-b border-border">
          <div
            ref={tablistRef}
            role="tablist"
            aria-label="J-Tea feature modules"
            className="landing-tablist-scroller flex items-center gap-1 pb-0.5"
          >
            {FEATURE_MODULES.map((mod, index) => {
              const Icon = MODULE_ICONS[mod.id];
              const isSelected = selectedId === mod.id;
              const tabId = `${baseId}-tab-${mod.id}`;
              const panelId = `${baseId}-panel-${mod.id}`;

              return (
                <button
                  key={mod.id}
                  id={tabId}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={panelId}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectByIndex(index, false)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`landing-tab inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-t-xl px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-card text-brand"
                      : "text-muted hover:bg-card/60 hover:text-foreground"
                  }`}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span>{mod.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panels sharing one grid cell (no gap/padding on the hidden="until-found" panel element) */}
        <div className="mt-8 grid grid-cols-1">
          {FEATURE_MODULES.map((mod, index) => {
            const isSelected = selectedId === mod.id;
            const tabId = `${baseId}-tab-${mod.id}`;
            const panelId = `${baseId}-panel-${mod.id}`;

            return (
              <div
                key={mod.id}
                id={panelId}
                ref={(el) => {
                  panelRefs.current[index] = el;
                }}
                role="tabpanel"
                aria-labelledby={tabId}
                {...(!isSelected ? { hidden: "until-found" as unknown as boolean } : {})}
                className="col-start-1 row-start-1"
              >
                <div className="landing-panel-animate grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Left: Structured Feature Details */}
                  <div className="lg:col-span-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      {mod.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-[1.7rem]">
                      {mod.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {mod.summary}
                    </p>

                    <ul className="mt-6 space-y-3.5">
                      {mod.highlights.map((item) => (
                        <li
                          key={item.label}
                          className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5"
                        >
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                            <Check className="size-3.5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-foreground">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-muted">
                              {item.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-brand/25 bg-brand-soft/70 px-3.5 py-2.5 text-xs font-medium text-foreground">
                      <Lock
                        className="size-3.5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{mod.privacyNote}</span>
                    </div>
                  </div>

                  {/* Right: Live Interactive Module Preview */}
                  <div className="lg:col-span-7">
                    <ModulePreview moduleId={mod.id} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
