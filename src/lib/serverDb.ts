import bundledDb from "../../data/db.json";
import type { Resource, SubjectItem } from "@/data/resources";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  type: string;
  subject: string;
  message: string;
  copyrightDeclared?: boolean;
  driveUrl?: string;
  moderationStatus?: "PENDING_REVIEW" | "APPROVED" | "REJECTED";
  createdAt: string;
}

export interface TakedownRequest {
  id: string;
  claimantName: string;
  claimantEmail: string;
  organization?: string;
  resourceIdOrTitle: string;
  resourceUrl?: string;
  reason: string;
  evidenceUrl?: string;
  declarationAccepted: boolean;
  status: "OPEN" | "REMOVED" | "DISMISSED";
  createdAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: string;
  targetId: string;
  details: string;
  timestamp: string;
}

export type PrepWaveCategory =
  | "pyq-solution"
  | "notes"
  | "important-pdf"
  | "one-shot";

export interface PrepWaveItem {
  id: string;
  title: string;
  subject: string;
  boardOrCourse: string;
  category: PrepWaveCategory;
  youtubeUrl: string;
  relatedContent: string;
  pdfUrl: string;
  priceInr: number;
  dateAdded: string;
  published: boolean;
}

export interface UpiOrder {
  id: string;
  itemId: string;
  itemTitle: string;
  amountInr: number;
  buyerName: string;
  buyerContact: string;
  utrNumber: string;
  status: "PENDING_VERIFICATION" | "APPROVED" | "REJECTED";
  accessCode: string;
  createdAt: string;
  reviewedAt?: string;
  reviewNote?: string;
}

export interface ServerDatabase {
  subjects: SubjectItem[];
  resources: Resource[];
  messages?: ContactMessage[];
  takedowns?: TakedownRequest[];
  auditLogs?: AuditLogEntry[];
  prepwaveItems?: PrepWaveItem[];
  upiOrders?: UpiOrder[];
}

const initialDb: ServerDatabase = {
  subjects: Array.isArray(bundledDb.subjects)
    ? (bundledDb.subjects as SubjectItem[])
    : [],
  resources: Array.isArray(bundledDb.resources)
    ? (bundledDb.resources as Resource[])
    : [],
  messages: [],
  takedowns: [],
  auditLogs: [],
  prepwaveItems: [],
  upiOrders: [],
};

// In-memory store for edge/serverless runtimes where filesystem is read-only
let memoryDb: ServerDatabase = {
  subjects: [...initialDb.subjects],
  resources: [...initialDb.resources],
  messages: [],
  takedowns: [],
  auditLogs: [],
  prepwaveItems: [],
  upiOrders: [],
};

export async function readServerDb(): Promise<ServerDatabase> {
  try {
    const fs = await import("fs/promises");
    const path = await import("path");
    const dbPath = path.join(process.cwd(), "data", "db.json");
    const raw = await fs.readFile(dbPath, "utf8");
    const parsed = JSON.parse(raw) as Partial<ServerDatabase>;
    return {
      subjects: Array.isArray(parsed.subjects)
        ? parsed.subjects
        : memoryDb.subjects,
      resources: Array.isArray(parsed.resources)
        ? parsed.resources
        : memoryDb.resources,
      messages: Array.isArray(parsed.messages)
        ? parsed.messages
        : memoryDb.messages ?? [],
      takedowns: Array.isArray(parsed.takedowns)
        ? parsed.takedowns
        : memoryDb.takedowns ?? [],
      auditLogs: Array.isArray(parsed.auditLogs)
        ? parsed.auditLogs
        : memoryDb.auditLogs ?? [],
      prepwaveItems: Array.isArray(parsed.prepwaveItems)
        ? parsed.prepwaveItems
        : memoryDb.prepwaveItems ?? [],
      upiOrders: Array.isArray(parsed.upiOrders)
        ? parsed.upiOrders
        : memoryDb.upiOrders ?? [],
    };
  } catch {
    return memoryDb;
  }
}

export async function writeServerDb(db: ServerDatabase): Promise<void> {
  memoryDb = db;
  try {
    const fs = await import("fs/promises");
    const path = await import("path");
    const dbPath = path.join(process.cwd(), "data", "db.json");
    await fs.mkdir(path.dirname(dbPath), { recursive: true });
    await fs.writeFile(dbPath, JSON.stringify(db, null, 2), "utf8");
  } catch {
    // Filesystem is read-only on Cloudflare Workers; keep updated in memory
  }
}

export function createAuditEntry(
  actor: string,
  action: string,
  targetId: string,
  details: string
): AuditLogEntry {
  return {
    id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    actor,
    action,
    targetId,
    details,
    timestamp: new Date().toISOString(),
  };
}
