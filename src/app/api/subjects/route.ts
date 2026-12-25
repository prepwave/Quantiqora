import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { createAuditEntry, readServerDb, writeServerDb } from "@/lib/serverDb";
import { isSameOriginRequest, sanitizeText } from "@/lib/security";
import type { SubjectItem } from "@/data/resources";

export async function GET() {
  const db = await readServerDb();
  return NextResponse.json({ subjects: db.subjects });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw = (await request.json()) as Partial<SubjectItem>;
    const name = sanitizeText(raw.name, 100);
    const code = sanitizeText(raw.code, 24).toUpperCase();

    if (!name || !code) {
      return NextResponse.json(
        { error: "Subject name and code are required." },
        { status: 400 }
      );
    }

    const subject: SubjectItem = {
      id: sanitizeText(raw.id, 80) || `sub-${Date.now()}`,
      name,
      code,
      course: sanitizeText(raw.course || "B.Tech", 40),
      branch: raw.branch || "All Branches",
      semester: (raw.semester ?? 1) as SubjectItem["semester"],
      year: Number(raw.year) || new Date().getFullYear(),
    };

    const db = await readServerDb();
    db.subjects = [subject, ...db.subjects];
    db.auditLogs = [
      createAuditEntry(
        session.email,
        "SUBJECT_CREATED",
        subject.id,
        `Added subject "${subject.name}" (${subject.code})`
      ),
      ...(db.auditLogs ?? []),
    ];
    await writeServerDb(db);

    return NextResponse.json({ subject, subjects: db.subjects });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = sanitizeText(searchParams.get("id"), 80);
  if (!id) {
    return NextResponse.json({ error: "Missing subject id" }, { status: 400 });
  }

  const db = await readServerDb();
  const removed = db.subjects.find((s) => s.id === id);
  db.subjects = db.subjects.filter((s) => s.id !== id);
  db.auditLogs = [
    createAuditEntry(
      session.email,
      "SUBJECT_DELETED",
      id,
      `Deleted subject "${removed?.name || id}"`
    ),
    ...(db.auditLogs ?? []),
  ];
  await writeServerDb(db);

  return NextResponse.json({ subjects: db.subjects });
}
