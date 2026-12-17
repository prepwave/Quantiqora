export interface ParsedDriveLink {
  isValid: boolean;
  isFolder: boolean;
  fileId: string | null;
  viewUrl: string | null;
  previewUrl: string | null;
  downloadUrl: string | null;
  reason?: string;
}

const PLACEHOLDER_IDS = new Set([
  "FILE_ID",
  "YOUR_FILE_ID",
  "DEMO_FILE_ID",
  "PLACEHOLDER",
  "EXAMPLE",
]);

/**
 * Validates a Google Drive URL (file or folder) and derives view, embed preview, and download URLs.
 */
export function parseGoogleDriveUrl(url?: string | null): ParsedDriveLink {
  if (!url || !url.trim()) {
    return {
      isValid: false,
      isFolder: false,
      fileId: null,
      viewUrl: null,
      previewUrl: null,
      downloadUrl: null,
      reason: "PDF link not configured yet",
    };
  }

  const trimmed = url.trim();

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      isValid: false,
      isFolder: false,
      fileId: null,
      viewUrl: null,
      previewUrl: null,
      downloadUrl: null,
      reason: "Invalid URL format",
    };
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return {
      isValid: false,
      isFolder: false,
      fileId: null,
      viewUrl: null,
      previewUrl: null,
      downloadUrl: null,
      reason: "Unsupported URL protocol",
    };
  }

  const isDriveHost =
    parsed.hostname === "drive.google.com" ||
    parsed.hostname === "docs.google.com";

  if (!isDriveHost) {
    return {
      isValid: false,
      isFolder: false,
      fileId: null,
      viewUrl: null,
      previewUrl: null,
      downloadUrl: null,
      reason: "Only Google Drive links are supported",
    };
  }

  // Check for folder link: /drive/folders/<id>
  const folderMatch = parsed.pathname.match(/\/drive\/(?:u\/\d+\/)?folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch?.[1]) {
    const folderId = folderMatch[1];
    return {
      isValid: true,
      isFolder: true,
      fileId: folderId,
      viewUrl: `https://drive.google.com/drive/folders/${folderId}`,
      previewUrl: `https://drive.google.com/embeddedfolderview?id=${folderId}#list`,
      downloadUrl: `https://drive.google.com/drive/folders/${folderId}`,
    };
  }

  // Match /file/d/<id>/... or ?id=<id>
  const pathMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  const queryId = parsed.searchParams.get("id");
  const fileId = pathMatch?.[1] || queryId;

  if (!fileId || PLACEHOLDER_IDS.has(fileId.toUpperCase())) {
    return {
      isValid: false,
      isFolder: false,
      fileId: null,
      viewUrl: null,
      previewUrl: null,
      downloadUrl: null,
      reason: "Placeholder — add a real Google Drive file ID",
    };
  }

  return {
    isValid: true,
    isFolder: false,
    fileId,
    viewUrl: `https://drive.google.com/file/d/${fileId}/view`,
    previewUrl: `https://drive.google.com/file/d/${fileId}/preview`,
    downloadUrl: `https://drive.google.com/uc?export=download&id=${fileId}`,
  };
}
