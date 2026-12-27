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

interface D1Prepared {
  bind: (...values: unknown[]) => D1Prepared;
  all: <T = Record<string, unknown>>() => Promise<{ results?: T[] }>;
  first: <T = Record<string, unknown>>() => Promise<T | null>;
  run: () => Promise<unknown>;
}

interface D1Binding {
  prepare: (sql: string) => D1Prepared;
  batch: (statements: D1Prepared[]) => Promise<unknown>;
}

async function getD1(): Promise<D1Binding | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx?.env as { DB?: D1Binding } | undefined;
    return env?.DB ?? null;
  } catch {
    return null;
  }
}

export async function readServerDb(): Promise<ServerDatabase> {
  const d1 = await getD1();
  if (d1) {
    try {
      const [pwRes, ordRes, msgRes, tdRes, logRes, subjKv, resKv] =
        await Promise.all([
          d1
            .prepare("SELECT * FROM prepwave_items ORDER BY date_added DESC")
            .all<Record<string, unknown>>(),
          d1
            .prepare("SELECT * FROM upi_orders ORDER BY created_at DESC")
            .all<Record<string, unknown>>(),
          d1
            .prepare("SELECT * FROM contact_messages ORDER BY created_at DESC")
            .all<Record<string, unknown>>(),
          d1
            .prepare("SELECT * FROM takedown_requests ORDER BY created_at DESC")
            .all<Record<string, unknown>>(),
          d1
            .prepare(
              "SELECT * FROM audit_logs ORDER BY timestamp DESC LIMIT 500"
            )
            .all<Record<string, unknown>>(),
          d1
            .prepare("SELECT value FROM app_kv WHERE key = 'subjects'")
            .first<{ value?: string }>(),
          d1
            .prepare("SELECT value FROM app_kv WHERE key = 'resources'")
            .first<{ value?: string }>(),
        ]);

      const subjects = subjKv?.value
        ? (JSON.parse(subjKv.value) as SubjectItem[])
        : initialDb.subjects;
      const resources = resKv?.value
        ? (JSON.parse(resKv.value) as Resource[])
        : initialDb.resources;

      const prepwaveItems: PrepWaveItem[] = (pwRes.results ?? []).map((r) => ({
        id: String(r.id),
        title: String(r.title),
        subject: String(r.subject),
        boardOrCourse: String(r.board_or_course),
        category: String(r.category) as PrepWaveCategory,
        youtubeUrl: String(r.youtube_url ?? ""),
        relatedContent: String(r.related_content),
        pdfUrl: String(r.pdf_url ?? ""),
        priceInr: Number(r.price_inr ?? 0),
        dateAdded: String(r.date_added),
        published: Number(r.published ?? 1) === 1,
      }));

      const upiOrders: UpiOrder[] = (ordRes.results ?? []).map((r) => ({
        id: String(r.id),
        itemId: String(r.item_id),
        itemTitle: String(r.item_title),
        amountInr: Number(r.amount_inr ?? 0),
        buyerName: String(r.buyer_name),
        buyerContact: String(r.buyer_contact),
        utrNumber: String(r.utr_number),
        status: String(r.status) as UpiOrder["status"],
        accessCode: String(r.access_code ?? ""),
        createdAt: String(r.created_at),
        reviewedAt: r.reviewed_at ? String(r.reviewed_at) : undefined,
        reviewNote: r.review_note ? String(r.review_note) : undefined,
      }));

      const messages: ContactMessage[] = (msgRes.results ?? []).map((r) => ({
        id: String(r.id),
        name: String(r.name),
        email: String(r.email),
        type: String(r.type),
        subject: String(r.subject),
        message: String(r.message),
        copyrightDeclared: Number(r.copyright_declared ?? 0) === 1,
        driveUrl: r.drive_url ? String(r.drive_url) : undefined,
        moderationStatus: r.moderation_status
          ? (String(r.moderation_status) as ContactMessage["moderationStatus"])
          : undefined,
        createdAt: String(r.created_at),
      }));

      const takedowns: TakedownRequest[] = (tdRes.results ?? []).map((r) => ({
        id: String(r.id),
        claimantName: String(r.claimant_name),
        claimantEmail: String(r.claimant_email),
        organization: r.organization ? String(r.organization) : undefined,
        resourceIdOrTitle: String(r.resource_id_or_title),
        resourceUrl: r.resource_url ? String(r.resource_url) : undefined,
        reason: String(r.reason),
        evidenceUrl: r.evidence_url ? String(r.evidence_url) : undefined,
        declarationAccepted: Number(r.declaration_accepted ?? 1) === 1,
        status: String(r.status) as TakedownRequest["status"],
        createdAt: String(r.created_at),
        reviewedAt: r.reviewed_at ? String(r.reviewed_at) : undefined,
        reviewedBy: r.reviewed_by ? String(r.reviewed_by) : undefined,
      }));

      const auditLogs: AuditLogEntry[] = (logRes.results ?? []).map((r) => ({
        id: String(r.id),
        actor: String(r.actor),
        action: String(r.action),
        targetId: String(r.target_id),
        details: String(r.details),
        timestamp: String(r.timestamp),
      }));

      return {
        subjects,
        resources,
        messages,
        takedowns,
        auditLogs,
        prepwaveItems,
        upiOrders,
      };
    } catch {
      // Fall back to memoryDb if D1 tables haven't been migrated yet
    }
  }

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
  const d1 = await getD1();
  if (d1) {
    try {
      const stmts: D1Prepared[] = [
        d1.prepare("DELETE FROM prepwave_items"),
        ...(db.prepwaveItems ?? []).map((p) =>
          d1
            .prepare(
              "INSERT INTO prepwave_items (id, title, subject, board_or_course, category, youtube_url, related_content, pdf_url, price_inr, date_added, published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
            )
            .bind(
              p.id,
              p.title,
              p.subject,
              p.boardOrCourse,
              p.category,
              p.youtubeUrl,
              p.relatedContent,
              p.pdfUrl,
              p.priceInr,
              p.dateAdded,
              p.published ? 1 : 0
            )
        ),
        d1.prepare("DELETE FROM upi_orders"),
        ...(db.upiOrders ?? []).map((o) =>
          d1
            .prepare(
              "INSERT INTO upi_orders (id, item_id, item_title, amount_inr, buyer_name, buyer_contact, utr_number, status, access_code, created_at, reviewed_at, review_note) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
            )
            .bind(
              o.id,
              o.itemId,
              o.itemTitle,
              o.amountInr,
              o.buyerName,
              o.buyerContact,
              o.utrNumber,
              o.status,
              o.accessCode,
              o.createdAt,
              o.reviewedAt ?? null,
              o.reviewNote ?? null
            )
        ),
        d1.prepare("DELETE FROM contact_messages"),
        ...(db.messages ?? []).map((m) =>
          d1
            .prepare(
              "INSERT INTO contact_messages (id, name, email, type, subject, message, copyright_declared, drive_url, moderation_status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
            )
            .bind(
              m.id,
              m.name,
              m.email,
              m.type,
              m.subject,
              m.message,
              m.copyrightDeclared ? 1 : 0,
              m.driveUrl ?? null,
              m.moderationStatus ?? "PENDING_REVIEW",
              m.createdAt
            )
        ),
        d1.prepare("DELETE FROM takedown_requests"),
        ...(db.takedowns ?? []).map((t) =>
          d1
            .prepare(
              "INSERT INTO takedown_requests (id, claimant_name, claimant_email, organization, resource_id_or_title, resource_url, reason, evidence_url, declaration_accepted, status, created_at, reviewed_at, reviewed_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
            )
            .bind(
              t.id,
              t.claimantName,
              t.claimantEmail,
              t.organization ?? null,
              t.resourceIdOrTitle,
              t.resourceUrl ?? null,
              t.reason,
              t.evidenceUrl ?? null,
              t.declarationAccepted ? 1 : 0,
              t.status,
              t.createdAt,
              t.reviewedAt ?? null,
              t.reviewedBy ?? null
            )
        ),
        d1.prepare("DELETE FROM audit_logs"),
        ...(db.auditLogs ?? []).slice(0, 500).map((a) =>
          d1
            .prepare(
              "INSERT INTO audit_logs (id, actor, action, target_id, details, timestamp) VALUES (?, ?, ?, ?, ?, ?)"
            )
            .bind(a.id, a.actor, a.action, a.targetId, a.details, a.timestamp)
        ),
        d1
          .prepare(
            "INSERT OR REPLACE INTO app_kv (key, value) VALUES ('subjects', ?)"
          )
          .bind(JSON.stringify(db.subjects)),
        d1
          .prepare(
            "INSERT OR REPLACE INTO app_kv (key, value) VALUES ('resources', ?)"
          )
          .bind(JSON.stringify(db.resources)),
      ];
      await d1.batch(stmts);
      return;
    } catch {
      // Fall through if D1 write fails
    }
  }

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
