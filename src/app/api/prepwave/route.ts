import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  createAuditEntry,
  readServerDb,
  writeServerDb,
  type PrepWaveCategory,
  type PrepWaveItem,
} from "@/lib/serverDb";
import { isSameOriginRequest, sanitizeText } from "@/lib/security";
import { extractYouTubeVideoId } from "@/lib/upi";

const VALID_CATEGORIES = new Set<PrepWaveCategory>([
  "pyq-solution",
  "notes",
  "important-pdf",
  "one-shot",
]);

function isSafeHttpUrl(url: string): boolean {
  try {
    const u = new URL(url.trim());
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const includeAll = searchParams.get("includeAll") === "1";
  const db = await readServerDb();
  const items = db.prepwaveItems ?? [];

  if (includeAll) {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ items });
  }

  // Never leak paid pdfUrl in public API responses
  const publicItems = items
    .filter((item) => item.published)
    .map((item) => ({
      ...item,
      pdfUrl: item.priceInr > 0 ? "" : item.pdfUrl,
      hasPaidPdf: item.priceInr > 0 && Boolean(item.pdfUrl),
    }));

  return NextResponse.json({ items: publicItems });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<PrepWaveItem>;
    const title = sanitizeText(body.title ?? "", 180);
    const subject = sanitizeText(body.subject ?? "", 120);
    const boardOrCourse = sanitizeText(body.boardOrCourse ?? "", 100);
    const category = VALID_CATEGORIES.has(body.category as PrepWaveCategory)
      ? (body.category as PrepWaveCategory)
      : "pyq-solution";
    const youtubeUrl = (body.youtubeUrl ?? "").trim();
    const relatedContent = sanitizeText(body.relatedContent ?? "", 3000);
    const pdfUrl = (body.pdfUrl ?? "").trim();
    const priceNum = Number(body.priceInr ?? 0);
    const priceInr =
      Number.isFinite(priceNum) && priceNum >= 0
        ? Math.min(Math.round(priceNum), 9999)
        : 0;

    if (!title || !subject || !relatedContent) {
      return NextResponse.json(
        { error: "Title, subject, and related content are required." },
        { status: 400 }
      );
    }

    if (youtubeUrl && !extractYouTubeVideoId(youtubeUrl)) {
      return NextResponse.json(
        { error: "Please provide a valid YouTube video/live URL." },
        { status: 400 }
      );
    }

    if (pdfUrl && !isSafeHttpUrl(pdfUrl)) {
      return NextResponse.json(
        { error: "Please provide a valid https:// PDF or Google Drive link." },
        { status: 400 }
      );
    }

    const db = await readServerDb();
    const newItem: PrepWaveItem = {
      id: `pw-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title,
      subject,
      boardOrCourse: boardOrCourse || "CBSE / AKTU",
      category,
      youtubeUrl,
      relatedContent,
      pdfUrl,
      priceInr,
      dateAdded: new Date().toISOString().split("T")[0],
      published: body.published !== false,
    };

    const nextItems = [newItem, ...(db.prepwaveItems ?? [])];
    const nextLogs = [
      createAuditEntry(
        session.email,
        "PREPWAVE_ITEM_CREATED",
        newItem.id,
        `${newItem.title} (₹${newItem.priceInr})`
      ),
      ...(db.auditLogs ?? []),
    ].slice(0, 500);

    await writeServerDb({
      ...db,
      prepwaveItems: nextItems,
      auditLogs: nextLogs,
    });

    return NextResponse.json({ item: newItem }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = (searchParams.get("id") ?? "").trim();
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const db = await readServerDb();
    const existing = db.prepwaveItems ?? [];
    const target = existing.find((i) => i.id === id);
    if (!target) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    const nextItems = existing.filter((i) => i.id !== id);
    const nextLogs = [
      createAuditEntry(
        session.email,
        "PREPWAVE_ITEM_DELETED",
        id,
        target.title
      ),
      ...(db.auditLogs ?? []),
    ].slice(0, 500);

    await writeServerDb({
      ...db,
      prepwaveItems: nextItems,
      auditLogs: nextLogs,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
