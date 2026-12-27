"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  KeyRound,
  Lock,
  PlayCircle,
  QrCode,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Unlock,
  X,
} from "lucide-react";
import type { PrepWaveCategory, PrepWaveItem } from "@/lib/serverDb";
import {
  buildUpiIntentUrl,
  extractYouTubeVideoId,
  UPI_CONFIG,
} from "@/lib/upi";
import { cn } from "@/lib/utils";

type PublicPrepWaveItem = PrepWaveItem & { hasPaidPdf?: boolean };

const CATEGORY_LABELS: Record<PrepWaveCategory, string> = {
  "pyq-solution": "PYQ Solutions",
  notes: "Notes",
  "important-pdf": "Important PDFs",
  "one-shot": "One Shot",
};

export function PrepWaveSpecialClient() {
  const [items, setItems] = useState<PublicPrepWaveItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"all" | PrepWaveCategory>("all");

  // Direct UPI Modal state
  const [selectedItem, setSelectedItem] = useState<PublicPrepWaveItem | null>(
    null
  );
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);

  // UTR Submission state
  const [buyerName, setBuyerName] = useState("");
  const [buyerContact, setBuyerContact] = useState("");
  const [utrNumber, setUtrNumber] = useState("");
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");
  const [orderError, setOrderError] = useState("");

  // Access Code Unlock state
  const [unlockUtr, setUnlockUtr] = useState("");
  const [unlockCode, setUnlockCode] = useState("");
  const [unlocking, setUnlocking] = useState(false);
  const [unlockError, setUnlockError] = useState("");
  const [unlockedPdf, setUnlockedPdf] = useState<{
    itemTitle: string;
    pdfUrl: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/prepwave")
      .then((r) => r.json())
      .then((data: { items?: PublicPrepWaveItem[] }) => {
        setItems(Array.isArray(data.items) ? data.items : []);
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedItem || selectedItem.priceInr <= 0) {
      return;
    }
    let active = true;
    const intentUrl = buildUpiIntentUrl({
      amountInr: selectedItem.priceInr,
      note: `PrepWave ${selectedItem.title}`,
      tr: selectedItem.id,
    });
    QRCode.toDataURL(intentUrl, {
      width: 220,
      margin: 2,
      color: { dark: "#064E3B", light: "#FFFDF2" },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [selectedItem]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.boardOrCourse.toLowerCase().includes(q) ||
        item.relatedContent.toLowerCase().includes(q)
      );
    });
  }, [items, search, category]);

  function openPaymentModal(item: PublicPrepWaveItem) {
    setQrDataUrl("");
    setSelectedItem(item);
    setOrderMessage("");
    setOrderError("");
    setUtrNumber("");
  }

  async function copyUpiId() {
    await navigator.clipboard.writeText(UPI_CONFIG.vpa);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  }

  async function handleOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedItem) return;
    setOrderError("");
    setOrderMessage("");
    setSubmittingOrder(true);
    try {
      const res = await fetch("/api/prepwave/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId: selectedItem.id,
          buyerName,
          buyerContact,
          utrNumber,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        message?: string;
        order?: { id: string; utrNumber: string };
      };
      if (!res.ok) {
        setOrderError(data.error || "Could not submit UTR.");
      } else {
        setOrderMessage(
          `Order ${data.order?.id ?? ""} received! ${data.message ?? ""}`
        );
        setUnlockUtr(data.order?.utrNumber ?? utrNumber);
        setUtrNumber("");
      }
    } catch {
      setOrderError("Network error while submitting UTR.");
    } finally {
      setSubmittingOrder(false);
    }
  }

  async function handleUnlockSubmit(e: React.FormEvent) {
    e.preventDefault();
    setUnlockError("");
    setUnlockedPdf(null);
    setUnlocking(true);
    try {
      const qs = new URLSearchParams({
        utr: unlockUtr.trim(),
        accessCode: unlockCode.trim(),
      });
      const res = await fetch(`/api/prepwave/orders?${qs.toString()}`);
      const data = (await res.json()) as {
        error?: string;
        unlocked?: boolean;
        itemTitle?: string;
        pdfUrl?: string;
      };
      if (!res.ok || !data.unlocked || !data.pdfUrl) {
        setUnlockError(
          data.error || "Invalid UTR / Access Code or pending verification."
        );
      } else {
        setUnlockedPdf({
          itemTitle: data.itemTitle ?? "PrepWave PDF",
          pdfUrl: data.pdfUrl,
        });
      }
    } catch {
      setUnlockError("Could not verify access code right now.");
    } finally {
      setUnlocking(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Search, Category Filters & Access Code Unlock */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-2xl border border-border bg-card p-5 lg:col-span-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search PrepWave videos, PYQ solutions, notes, CBSE / AKTU..."
              className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "All Resources"],
                ["pyq-solution", "PYQ Solutions"],
                ["notes", "Notes"],
                ["important-pdf", "Important PDFs"],
                ["one-shot", "One Shot"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                  category === key
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Access Code Unlock Box */}
        <div className="rounded-2xl border border-primary/25 bg-secondary/40 p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-primary">
            <KeyRound className="h-4 w-4" />
            <span>Already Paid via UPI? Unlock PDF</span>
          </div>
          <p className="mt-1 text-xs text-muted">
            Enter your 12-digit UTR &amp; approved Access Code to open your PDF.
          </p>
          <form onSubmit={handleUnlockSubmit} className="mt-3 space-y-2">
            <input
              type="text"
              required
              value={unlockUtr}
              onChange={(e) => setUnlockUtr(e.target.value)}
              placeholder="UPI UTR Number"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
            />
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={unlockCode}
                onChange={(e) => setUnlockCode(e.target.value)}
                placeholder="Access Code (e.g. PW-1A2B3C4D)"
                className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-xs uppercase text-foreground focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                disabled={unlocking}
                className="rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground hover:opacity-90 disabled:opacity-60"
              >
                {unlocking ? "..." : "Unlock"}
              </button>
            </div>
          </form>
          {unlockError && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {unlockError}
            </p>
          )}
          {unlockedPdf && (
            <div className="mt-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
              <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                Unlocked: {unlockedPdf.itemTitle}
              </p>
              <a
                href={unlockedPdf.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground hover:opacity-90"
              >
                <Unlock className="h-3.5 w-3.5" />
                Open / Download PDF
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Resource Cards */}
      {loading ? (
        <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted">
          Loading PrepWave Special resources...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-accent" />
          <h2 className="mt-3 text-lg font-bold text-foreground">
            PrepWave Special Resources Coming Soon
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-muted">
            Abhi koi matching PrepWave Special video + PDF item added nahi hai.
            Admin Panel (`/admin` → PrepWave Special) se naya YouTube video,
            related content aur PDF upload kar sakte hain.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((item) => {
            const videoId = item.youtubeUrl
              ? extractYouTubeVideoId(item.youtubeUrl)
              : null;
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
              >
                {/* Video Directly Paired Above Related Content */}
                {videoId ? (
                  <div className="aspect-video w-full bg-black">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                      title={item.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-video w-full items-center justify-center bg-secondary/50 text-muted">
                    <PlayCircle className="h-10 w-10" />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                          {CATEGORY_LABELS[item.category]}
                        </span>
                        <span className="rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-muted">
                          {item.boardOrCourse}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-xs font-bold",
                          item.priceInr > 0
                            ? "bg-accent/20 text-foreground"
                            : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        )}
                      >
                        {item.priceInr > 0 ? `₹${item.priceInr} PDF` : "FREE PDF"}
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold leading-snug text-foreground">
                      {item.title}
                    </h2>
                    <p className="text-xs font-semibold text-primary">
                      Subject: {item.subject}
                    </p>

                    <div className="rounded-xl bg-secondary/35 p-3.5 text-sm leading-relaxed whitespace-pre-line text-foreground/90">
                      {item.relatedContent}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                    {item.youtubeUrl && (
                      <a
                        href={item.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-foreground"
                      >
                        <PlayCircle className="h-4 w-4 text-primary" />
                        Watch on YouTube
                      </a>
                    )}

                    {item.priceInr <= 0 ? (
                      item.pdfUrl ? (
                        <a
                          href={item.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:opacity-90"
                        >
                          <FileText className="h-4 w-4" />
                          Access Free PDF
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="text-xs text-muted">
                          Video notes included above
                        </span>
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() => openPaymentModal(item)}
                        className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-accent-foreground hover:opacity-90"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        Unlock PDF (₹{item.priceInr}) via Direct UPI
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Direct UPI Payment Modal (Zero Intermediary) */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="upi-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-bold text-primary">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  100% Direct Bank UPI (Zero Intermediary)
                </span>
                <h2
                  id="upi-modal-title"
                  className="mt-2 text-lg font-extrabold text-foreground"
                >
                  Unlock: {selectedItem.title}
                </h2>
                <p className="text-xs text-muted">
                  Pay ₹{selectedItem.priceInr} directly to{" "}
                  <strong>{UPI_CONFIG.payeeName}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedItem(null);
                  setQrDataUrl("");
                }}
                aria-label="Close payment modal"
                className="rounded-lg p-1.5 text-muted hover:bg-secondary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid gap-4 rounded-xl border border-border bg-card p-4 sm:grid-cols-2">
              <div className="flex flex-col items-center justify-center rounded-xl bg-[#FFFDF2] p-3">
                {qrDataUrl ? (
                  <Image
                    src={qrDataUrl}
                    alt={`UPI QR code for ${UPI_CONFIG.vpa}`}
                    width={160}
                    height={160}
                    unoptimized
                    className="h-40 w-40 rounded-lg"
                  />
                ) : (
                  <QrCode className="h-24 w-24 text-primary" />
                )}
                <span className="mt-1.5 text-[11px] font-semibold text-[#17251B]">
                  Scan with GPay / PhonePe / Paytm
                </span>
              </div>

              <div className="flex flex-col justify-between space-y-3">
                <div>
                  <p className="text-xs text-muted">Payee Name</p>
                  <p className="text-sm font-bold text-foreground">
                    {UPI_CONFIG.payeeName}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Direct UPI ID</p>
                  <div className="mt-0.5 flex items-center gap-2">
                    <code className="rounded bg-secondary px-2 py-1 text-xs font-bold text-foreground">
                      {UPI_CONFIG.vpa}
                    </code>
                    <button
                      type="button"
                      onClick={copyUpiId}
                      className="inline-flex items-center gap-1 rounded border border-border px-2 py-1 text-xs font-semibold hover:bg-secondary"
                    >
                      {copiedUpi ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted">Amount</p>
                  <p className="text-xl font-extrabold text-primary">
                    ₹{selectedItem.priceInr}
                  </p>
                </div>
                <a
                  href={buildUpiIntentUrl({
                    amountInr: selectedItem.priceInr,
                    note: `PrepWave ${selectedItem.title}`,
                    tr: selectedItem.id,
                  })}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2.5 text-xs font-bold text-primary-foreground hover:opacity-90"
                >
                  <Smartphone className="h-4 w-4" />
                  Pay ₹{selectedItem.priceInr} via UPI App
                </a>
              </div>
            </div>

            <form onSubmit={handleOrderSubmit} className="mt-5 space-y-3">
              <p className="text-xs font-bold text-foreground">
                Step 2: Submit Payment Reference (UTR) for Verification
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Your Full Name *"
                  className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={buyerContact}
                  onChange={(e) => setBuyerContact(e.target.value)}
                  placeholder="Email or WhatsApp No. *"
                  className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <input
                type="text"
                required
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                placeholder="12-digit UPI UTR / Transaction Ref No. *"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
              />
              {orderError && (
                <p className="text-xs font-semibold text-red-600">
                  {orderError}
                </p>
              )}
              {orderMessage && (
                <p className="rounded-lg bg-emerald-500/10 p-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {orderMessage}
                </p>
              )}
              <button
                type="submit"
                disabled={submittingOrder}
                className="w-full rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground hover:opacity-90 disabled:opacity-60"
              >
                {submittingOrder
                  ? "Submitting UTR..."
                  : "Submit UTR for Verification"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
