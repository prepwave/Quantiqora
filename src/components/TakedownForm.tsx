"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, ShieldAlert } from "lucide-react";

export function TakedownForm() {
  const [claimantName, setClaimantName] = useState("");
  const [claimantEmail, setClaimantEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [resourceIdOrTitle, setResourceIdOrTitle] = useState("");
  const [resourceUrl, setResourceUrl] = useState("");
  const [evidenceUrl, setEvidenceUrl] = useState("");
  const [reason, setReason] = useState("");
  const [declarationAccepted, setDeclarationAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!declarationAccepted) {
      setError(
        "Please accept the good-faith rights-owner declaration to submit a complaint."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/takedown", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          claimantName: claimantName.trim(),
          claimantEmail: claimantEmail.trim(),
          organization: organization.trim(),
          resourceIdOrTitle: resourceIdOrTitle.trim(),
          resourceUrl: resourceUrl.trim(),
          evidenceUrl: evidenceUrl.trim(),
          reason: reason.trim(),
          declarationAccepted,
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.success) {
        setError(data.error || "Could not submit copyright complaint.");
        return;
      }

      setSuccessMessage(
        data.message || "Copyright complaint recorded for admin review."
      );
      setClaimantName("");
      setClaimantEmail("");
      setOrganization("");
      setResourceIdOrTitle("");
      setResourceUrl("");
      setEvidenceUrl("");
      setReason("");
      setDeclarationAccepted(false);
    } catch {
      setError("Network error while submitting complaint. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="td-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Claimant Full Name *
          </label>
          <input
            id="td-name"
            type="text"
            required
            value={claimantName}
            onChange={(e) => setClaimantName(e.target.value)}
            placeholder="Your full legal name"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="td-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Claimant Email *
          </label>
          <input
            id="td-email"
            type="email"
            required
            value={claimantEmail}
            onChange={(e) => setClaimantEmail(e.target.value)}
            placeholder="rights-owner@example.com"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="td-org"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Publisher / Organization (Optional)
          </label>
          <input
            id="td-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="e.g. Author, Publisher, or University"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="td-resource"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Resource Title or ID *
          </label>
          <input
            id="td-resource"
            type="text"
            required
            value={resourceIdOrTitle}
            onChange={(e) => setResourceIdOrTitle(e.target.value)}
            placeholder="Exact resource title or ID"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="td-url"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Linked Resource / Drive URL (Optional)
          </label>
          <input
            id="td-url"
            type="url"
            value={resourceUrl}
            onChange={(e) => setResourceUrl(e.target.value)}
            placeholder="https://drive.google.com/..."
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="td-evidence"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Ownership Evidence / Reference URL (Optional)
          </label>
          <input
            id="td-evidence"
            type="url"
            value={evidenceUrl}
            onChange={(e) => setEvidenceUrl(e.target.value)}
            placeholder="Official publication or ISBN/copyright reference URL"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="td-reason"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Complaint Details &amp; Basis of Rights *
        </label>
        <textarea
          id="td-reason"
          rows={4}
          required
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Describe the copyrighted work and why you are requesting removal or link disabling..."
          className="w-full rounded-xl border border-border bg-background p-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-elevated p-3.5 text-xs leading-relaxed text-muted">
        <input
          type="checkbox"
          required
          checked={declarationAccepted}
          onChange={(e) => setDeclarationAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
        />
        <span>
          <strong className="text-foreground">Good-Faith Declaration:</strong>{" "}
          I declare that I am the copyright owner or authorized to act on
          behalf of the owner, that the information in this notice is accurate,
          and that the use of the identified material is not authorized by the
          copyright owner, its agent, or applicable law.
        </span>
      </label>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-primary/30 bg-secondary px-4 py-3 text-sm font-medium text-secondary-foreground"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
          <span>{successMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
        )}
        {submitting ? "Submitting..." : "Submit Takedown Request"}
      </button>
    </form>
  );
}
