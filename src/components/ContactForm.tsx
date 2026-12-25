"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Send } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("General Inquiry");
  const [subject, setSubject] = useState("");
  const [driveUrl, setDriveUrl] = useState("");
  const [message, setMessage] = useState("");
  const [copyrightDeclared, setCopyrightDeclared] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const isResourceSubmission = type === "Submit Google Drive Resource";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (isResourceSubmission && !copyrightDeclared) {
      setError(
        "Please confirm the contributor copyright declaration before submitting."
      );
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          type,
          subject: subject.trim(),
          driveUrl: isResourceSubmission ? driveUrl.trim() : "",
          copyrightDeclared: isResourceSubmission ? copyrightDeclared : false,
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        deliveredBy?: string;
        web3formsKey?: string;
        emailSubject?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.success) {
        setError(data.error || "Failed to send message. Please try again.");
        return;
      }

      if (data.deliveredBy === "web3forms-client" && data.web3formsKey) {
        const w3Res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: data.web3formsKey,
            name: name.trim(),
            email: email.trim(),
            subject:
              data.emailSubject || subject.trim() || "Quantiqora Contact",
            message: `Type: ${type}\nSubject: ${subject.trim()}\nDrive URL: ${driveUrl.trim() || "N/A"}\n\n${message.trim()}`,
          }),
        });

        const w3Data = (await w3Res.json().catch(() => ({}))) as {
          success?: boolean;
          message?: string;
        };

        if (!w3Res.ok || !w3Data.success) {
          setError(
            w3Data.message ||
              "Could not deliver email right now. Your submission was saved for admin review."
          );
          return;
        }

        setSuccessMessage(
          isResourceSubmission
            ? "Submission sent and queued for admin rights review before any public listing."
            : "Message sent successfully! Thank you for contacting Quantiqora."
        );
      } else {
        setSuccessMessage(
          data.message || "Your message has been sent successfully!"
        );
      }

      setName("");
      setEmail("");
      setSubject("");
      setDriveUrl("");
      setMessage("");
      setCopyrightDeclared(false);
    } catch {
      setError("Network error while sending message. Please try again.");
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
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rahul Verma"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Your Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-type"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Inquiry Type
          </label>
          <select
            id="contact-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="General Inquiry">General Inquiry</option>
            <option value="Submit Google Drive Resource">
              Submit Google Drive Notes / PYQ / Quantum
            </option>
            <option value="Request Missing Subject">
              Request Missing Subject / Paper
            </option>
            <option value="Report Broken Link">Report Broken Link</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Subject / Topic
          </label>
          <input
            id="contact-subject"
            type="text"
            maxLength={160}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. BCS501 DBMS 2025 PYQ or Unit 1 Notes"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {isResourceSubmission && (
        <div>
          <label
            htmlFor="contact-drive-url"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Google Drive URL (Validated)
          </label>
          <input
            id="contact-drive-url"
            type="url"
            value={driveUrl}
            onChange={(e) => setDriveUrl(e.target.value)}
            placeholder="https://drive.google.com/file/d/..."
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>
      )}

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Message / Details *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message, or describe Subject Name, Code, Semester & Year..."
          className="w-full rounded-xl border border-border bg-background p-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      {isResourceSubmission && (
        <label className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-elevated p-3.5 text-xs leading-relaxed text-muted">
          <input
            type="checkbox"
            required
            checked={copyrightDeclared}
            onChange={(e) => setCopyrightDeclared(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
          />
          <span>
            <strong className="text-foreground">Contributor Declaration:</strong>{" "}
            I confirm that I created this material or have permission to share
            it, and it does not include pirated commercial textbooks. Note:
            checking this box does not alone establish legal authorization —
            submissions stay pending until admin review.
          </span>
        </label>
      )}

      <p className="text-xs text-muted">
        By submitting, you agree that your name, email, and message will be
        processed solely to respond to your request as described in our{" "}
        <Link href="/privacy-policy" className="text-primary underline">
          Privacy Policy
        </Link>
        . For copyright removal requests, please use the{" "}
        <Link href="/takedown" className="text-primary underline">
          Copyright Takedown Form
        </Link>
        .
      </p>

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
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
