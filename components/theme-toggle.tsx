"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const isDark = () => document.documentElement.dataset.theme === "dark";

function toggleTheme() {
  const next = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

/** A labeled on/off switch for the green header. */
export function ThemeToggle({
  compact = false,
  className = "",
}: {
  /** Hides the words on very narrow phones, where they don't fit. */
  compact?: boolean;
  className?: string;
}) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  // The switch is drawn with dark: classes, so it is right before React loads.
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      onClick={toggleTheme}
      className={`group flex min-h-12 cursor-pointer items-center gap-2 rounded-lg px-2 text-base font-semibold text-on-panel ${className}`}
    >
      <span className={compact ? "max-[22.5rem]:sr-only" : undefined}>
        Dark mode
      </span>
      <span
        aria-hidden="true"
        className="flex h-7 w-12 flex-none items-center rounded-full border-2 border-on-panel px-0.5 transition-colors group-hover:bg-on-panel/15 motion-reduce:transition-none dark:border-blaze dark:bg-blaze dark:group-hover:bg-blaze"
      >
        <span className="size-5 rounded-full bg-on-panel transition-transform motion-reduce:transition-none dark:translate-x-5 dark:bg-panel" />
      </span>
    </button>
  );
}
