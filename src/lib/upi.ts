export const UPI_CONFIG = {
  vpa: "9838704990@axl",
  payeeName: "Pushpendra Singh",
  currency: "INR",
} as const;

export function buildUpiIntentUrl(params: {
  amountInr: number;
  note: string;
  tr?: string;
}): string {
  const qs = new URLSearchParams({
    pa: UPI_CONFIG.vpa,
    pn: UPI_CONFIG.payeeName,
    am: params.amountInr.toFixed(2),
    cu: UPI_CONFIG.currency,
    tn: params.note.slice(0, 60),
  });
  if (params.tr) {
    qs.set("tr", params.tr.slice(0, 35));
  }
  return `upi://pay?${qs.toString()}`;
}

export function extractYouTubeVideoId(url: string): string | null {
  try {
    const u = new URL(url.trim());
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace(/^\/+/, "").split("/")[0];
      return id || null;
    }
    if (u.hostname.includes("youtube.com")) {
      if (u.pathname.startsWith("/watch")) {
        return u.searchParams.get("v");
      }
      if (
        u.pathname.startsWith("/live/") ||
        u.pathname.startsWith("/embed/") ||
        u.pathname.startsWith("/shorts/")
      ) {
        const parts = u.pathname.split("/").filter(Boolean);
        return parts[1] || null;
      }
    }
  } catch {
    return null;
  }
  return null;
}
