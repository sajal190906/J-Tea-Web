"use client";

import { ChevronDown, Search, X } from "lucide-react";
import { useId, useMemo, useRef, useState } from "react";
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  type FaqCategory,
} from "./faqData";

export function FaqAccordion() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategory>("All");
  const [allExpanded, setAllExpanded] = useState(false);
  const searchInputId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      return (
        item.question.toLowerCase().includes(normalized) ||
        item.answer.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(normalized))
      );
    });
  }, [query, category]);

  const handleToggleAll = () => {
    const nextOpen = !allExpanded;
    setAllExpanded(nextOpen);

    const container = containerRef.current;
    if (!container) return;
    for (const details of container.querySelectorAll("details")) {
      details.open = nextOpen;
    }
  };

  const syncAllExpandedState = () => {
    const container = containerRef.current;
    if (!container) return;
    const allDetails = Array.from(container.querySelectorAll("details"));
    if (allDetails.length === 0) {
      setAllExpanded(false);
      return;
    }
    setAllExpanded(allDetails.every((el) => el.open));
  };

  return (
    <div className="space-y-6">
      {/* Search & Category Controls */}
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs">
        <label
          htmlFor={searchInputId}
          className="block text-sm font-semibold text-foreground"
        >
          Search J-Tea FAQs
        </label>
        <p className="mt-1 text-xs text-muted">
          Try searching &ldquo;Ghost Mode&rdquo;, &ldquo;CGPA&rdquo;,
          &ldquo;@mail.jiit.ac.in&rdquo;, &ldquo;Skill Swap&rdquo;,
          &ldquo;Campus Feed&rdquo;, &ldquo;Events&rdquo;, or &ldquo;unknown
          apps&rdquo;.
        </p>

        <div className="relative mt-3">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id={searchInputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter questions by topic or keyword..."
            className="min-h-11 w-full rounded-xl border border-border bg-surface py-2.5 pr-10 pl-10 text-sm text-foreground placeholder:text-muted focus:border-brand focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2.5 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted transition-colors hover:bg-card hover:text-foreground cursor-pointer"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Category Pills + Expand/Collapse All */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter FAQs by category"
            className="flex flex-wrap gap-1.5"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCategory(cat);
                    setAllExpanded(false);
                  }}
                  className={`min-h-9 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border bg-surface text-muted hover:border-brand/40 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filteredItems.length > 0 && (
            <button
              type="button"
              aria-expanded={allExpanded}
              onClick={handleToggleAll}
              className="inline-flex min-h-9 items-center rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-brand cursor-pointer"
            >
              {allExpanded ? "Collapse all" : "Expand all"}
            </button>
          )}
        </div>

        {/* Live Result Count */}
        <p
          aria-live="polite"
          className="mt-3 text-xs font-medium text-muted"
        >
          Showing {filteredItems.length} of {FAQ_ITEMS.length} help articles
          {category !== "All" ? ` in ${category}` : ""}
          {query.trim() ? ` matching "${query.trim()}"` : ""}.
        </p>
      </div>

      {/* Accordion Items */}
      {filteredItems.length > 0 ? (
        <div ref={containerRef} className="space-y-3">
          {filteredItems.map((item) => (
            <details
              key={item.id}
              onToggle={syncAllExpandedState}
              className="jtea-faq-details rounded-2xl border border-border bg-card transition-colors open:border-brand/45 shadow-xs"
            >
              <summary className="flex min-h-14 items-center gap-3 px-5 py-4 text-left text-sm font-semibold text-foreground select-none hover:text-brand sm:text-base">
                <ChevronDown
                  className="jtea-faq-chevron size-4.5 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span className="flex-1">{item.question}</span>
                <span className="hidden shrink-0 rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted sm:inline-block">
                  {item.category}
                </span>
              </summary>

              <div className="border-t border-border/80 px-5 pt-3.5 pb-5 pl-12 text-sm leading-relaxed text-muted">
                <span className="mb-2 inline-block rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted sm:hidden">
                  {item.category}
                </span>
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <p className="font-display text-base font-bold text-foreground">
            No matching FAQ found
          </p>
          <p className="mt-1.5 text-sm text-muted">
            Try clearing your search filter or reach out directly via Contact
            &amp; Report below.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 inline-flex min-h-10 items-center rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground transition-colors hover:bg-brand-hover cursor-pointer"
          >
            Reset search &amp; filters
          </button>
        </div>
      )}
    </div>
  );
}
