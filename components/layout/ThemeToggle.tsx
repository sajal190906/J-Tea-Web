"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = isMounted && resolvedTheme === "dark";

  const handleToggle = () => {
    const nextScheme = resolvedTheme === "dark" ? "light" : "dark";
    // Return to "system" when undoing back to the OS preference so users are not
    // invisibly pinned against future system theme changes.
    if (systemTheme && nextScheme === systemTheme) {
      setTheme("system");
    } else {
      setTheme(nextScheme);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={
        isMounted
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Toggle color theme"
      }
      title={
        isMounted
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Toggle color theme"
      }
      className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-brand/50 hover:text-brand cursor-pointer"
    >
      {isMounted ? (
        isDark ? (
          <Sun className="size-4" aria-hidden="true" />
        ) : (
          <Moon className="size-4" aria-hidden="true" />
        )
      ) : (
        <span className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}
