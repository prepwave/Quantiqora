"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type ColorScheme = "light" | "dark";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("quantiqora-theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("quantiqora-theme-change", callback);
  };
}

function getSnapshot(): ColorScheme {
  try {
    const stored = localStorage.getItem("color-scheme");
    if (stored === "dark" || stored === "light") return stored;
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    if (meta?.content === "dark") return "dark";
  } catch {
    // Ignore storage access errors
  }
  return "light";
}

function getServerSnapshot(): ColorScheme {
  return "light";
}

export function ThemeToggle() {
  const scheme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const toggleScheme = () => {
    const next: ColorScheme = scheme === "dark" ? "light" : "dark";
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    if (meta) {
      meta.content = next;
    }

    try {
      if (next === "light") {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", next);
      }
    } catch {
      // Ignore storage access errors
    }

    window.dispatchEvent(new Event("quantiqora-theme-change"));
  };

  return (
    <button
      type="button"
      onClick={toggleScheme}
      aria-label={`Switch to ${scheme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${scheme === "dark" ? "light" : "dark"} mode`}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-secondary focus-visible:outline-none"
    >
      {scheme === "dark" ? (
        <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
      )}
    </button>
  );
}
