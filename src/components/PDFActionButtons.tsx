"use client";

import { useRef, useState } from "react";
import {
  Clock,
  Download,
  ExternalLink,
  Eye,
  PlayCircle,
  Video,
  X,
} from "lucide-react";
import { parseGoogleDriveUrl } from "@/lib/drive";
import type { Resource } from "@/data/resources";

interface PDFActionButtonsProps {
  resource: Resource;
}

export function PDFActionButtons({ resource }: PDFActionButtonsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [previewActive, setPreviewActive] = useState(false);

  const drive = parseGoogleDriveUrl(resource.fileUrl);

  const openPreview = () => {
    if (!drive.isValid) return;
    setPreviewActive(true);
    dialogRef.current?.showModal();
  };

  const closePreview = () => {
    dialogRef.current?.close();
    setPreviewActive(false);
  };

  return (
    <div className="space-y-2.5">
      {drive.isValid && drive.viewUrl && drive.downloadUrl ? (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openPreview}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            {drive.isFolder ? "Preview Folder" : "View PDF"}
          </button>

          <a
            href={drive.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-primary/30 bg-secondary px-3.5 py-2 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {drive.isFolder ? "Open Drive" : "Download PDF"}
          </a>

          <a
            href={drive.viewUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open in Google Drive"
            aria-label={`Open ${resource.title} in Google Drive`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-primary/40 hover:text-primary"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      ) : (
        <div
          className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-border bg-surface-elevated px-3 py-2 text-xs text-muted"
          title={drive.reason}
        >
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            PDF Link Pending
          </span>
          <span className="font-mono text-[11px] opacity-80">Google Drive</span>
        </div>
      )}

      {(resource.videoUrl || resource.solutionVideoUrl) && (
        <div className="flex flex-wrap gap-2">
          {resource.solutionVideoUrl && (
            <a
              href={resource.solutionVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:bg-accent/10"
            >
              <PlayCircle className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Solution Video
            </a>
          )}
          {resource.videoUrl && (
            <a
              href={resource.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-secondary"
            >
              <Video className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Related Lecture
            </a>
          )}
        </div>
      )}

      {drive.isValid && drive.previewUrl && (
        <dialog
          ref={dialogRef}
          aria-labelledby={`preview-title-${resource.id}`}
          onClose={() => setPreviewActive(false)}
          className="m-auto w-[min(94vw,960px)] rounded-2xl border border-border bg-surface p-0 text-foreground shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
            <div className="min-w-0 pr-4">
              <h1
                id={`preview-title-${resource.id}`}
                className="truncate text-base font-bold text-foreground"
              >
                {resource.title}
              </h1>
              <p className="text-xs text-muted">
                {resource.subject} ({resource.subjectCode}) &bull; Sem{" "}
                {resource.semester}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {drive.viewUrl && (
                <a
                  href={drive.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary sm:inline-flex"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Open in Drive
                </a>
              )}
              <button
                type="button"
                onClick={closePreview}
                autoFocus
                aria-label="Close PDF preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-secondary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="h-[75vh] w-full bg-surface-elevated">
            {previewActive && (
              <iframe
                src={drive.previewUrl}
                title={`PDF preview for ${resource.title}`}
                className="h-full w-full border-0"
                allow="autoplay"
              />
            )}
          </div>
        </dialog>
      )}
    </div>
  );
}
