"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

const CONSENT_KEY = "quantiqora_cookie_consent";
const CONSENT_EVENT = "quantiqora-cookie-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot(): boolean {
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return true;
  }
}

function getServerSnapshot(): boolean {
  return true;
}

export function CookieBanner() {
  const accepted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (accepted) return null;

  const handleAccept = () => {
    try {
      localStorage.setItem(CONSENT_KEY, "accepted");
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <aside
      aria-label="Cookie and Privacy Notice"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-2xl border border-border bg-surface p-4 shadow-xl sm:flex sm:items-center sm:justify-between sm:gap-4 sm:px-6"
    >
      <div className="flex items-start gap-3 text-xs leading-relaxed text-muted sm:text-sm">
        <Cookie
          className="mt-0.5 h-5 w-5 shrink-0 text-accent"
          aria-hidden="true"
        />
        <p>
          Quantiqora uses only strictly essential cookies &amp; local storage
          (theme &amp; admin security) with zero ad tracking, in compliance with
          India&apos;s DPDP Act 2023.{" "}
          <Link
            href="/cookies"
            className="font-semibold text-primary underline"
          >
            Cookie Policy
          </Link>{" "}
          &bull;{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-primary underline"
          >
            Privacy Policy
          </Link>
        </p>
      </div>

      <div className="mt-3 flex shrink-0 items-center gap-2 sm:mt-0">
        <button
          type="button"
          onClick={handleAccept}
          className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover sm:text-sm"
        >
          Accept Essential
        </button>
      </div>
    </aside>
  );
}
