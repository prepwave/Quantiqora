import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { createAuditEntry, readServerDb, writeServerDb } from "@/lib/serverDb";
import { isSameOriginRequest, sanitizeText } from "@/lib/security";
import type { Resource, RightsStatus } from "@/data/resources";

const VALID_RIGHTS_STATUSES = new Set<RightsStatus>([
  "VERIFIED_PERMISSION",
  "OFFICIAL_PUBLIC_SOURCE",
  "OPEN_LICENSE",
  "USER_SUBMITTED_PERMISSION_PENDING",
  "UNKNOWN_RIGHTS",
  "TAKEDOWN_REQUESTED",
  "REMOVED",
]);

function isPubliclyVisible(r: Resource): boolean {
  return (
    r.rightsStatus !== "REMOVED" && r.rightsStatus !== "TAKEDOWN_REQUESTED"
  );
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const includeAll = searchParams.get("includeAll") === "1";

  const db = await readServerDb();
  if (includeAll) {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({
      resources: db.resources,
      auditLogs: db.auditLogs ?? [],
    });
  }

  return NextResponse.json({
    resources: db.resources.filter(isPubliclyVisible),
  });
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
    const raw = (await request.json()) as Partial<Resource>;
    const title = sanitizeText(raw.title, 180);
    const subject = sanitizeText(raw.subject, 100);
    const subjectCode = sanitizeText(raw.subjectCode || "AKTU", 24).toUpperCase();

    if (!title || !subject) {
      return NextResponse.json(
        { error: "Resource title and subject are required." },
        { status: 400 }
      );
    }

    const rightsStatus: RightsStatus =
      raw.rightsStatus && VALID_RIGHTS_STATUSES.has(raw.rightsStatus)
        ? raw.rightsStatus
        : "USER_SUBMITTED_PERMISSION_PENDING";

    const resource: Resource = {
      id: sanitizeText(raw.id, 80) || `res-${Date.now()}`,
      title,
      subject,
      subjectCode,
      course: sanitizeText(raw.course || "B.Tech", 40),
      branch: raw.branch || "All Branches",
      semester: (raw.semester ?? 1) as Resource["semester"],
      year: Number(raw.year) || new Date().getFullYear(),
      category: raw.category || "notes",
      subCategory: raw.subCategory
        ? sanitizeText(raw.subCategory, 40)
        : undefined,
      unit: raw.unit ? sanitizeText(raw.unit, 40) : "All Units",
      description: sanitizeText(
        raw.description || `${subject} (${subjectCode}) study resource.`,
        400
      ),
      fileUrl: typeof raw.fileUrl === "string" ? raw.fileUrl.trim() : "",
      videoUrl:
        typeof raw.videoUrl === "string" && raw.videoUrl.trim()
          ? raw.videoUrl.trim()
          : undefined,
      solutionVideoUrl:
        typeof raw.solutionVideoUrl === "string" && raw.solutionVideoUrl.trim()
          ? raw.solutionVideoUrl.trim()
          : undefined,
      university: "AKTU",
      fileType: "PDF",
      dateAdded: new Date().toISOString().slice(0, 10),
      featured: Boolean(raw.featured),
      rightsStatus,
      originalSource: raw.originalSource
        ? sanitizeText(raw.originalSource, 160)
        : "Admin upload",
      copyrightOwner: raw.copyrightOwner
        ? sanitizeText(raw.copyrightOwner, 120)
        : undefined,
      licenseType: raw.licenseType
        ? sanitizeText(raw.licenseType, 80)
        : undefined,
      lastReviewedAt: new Date().toISOString().slice(0, 10),
    };

    const db = await readServerDb();
    db.resources = [resource, ...db.resources];
    db.auditLogs = [
      createAuditEntry(
        session.email,
        "RESOURCE_CREATED",
        resource.id,
        `Created "${resource.title}" with status ${rightsStatus}`
      ),
      ...(db.auditLogs ?? []),
    ];
    await writeServerDb(db);

    return NextResponse.json({
      resource,
      resources: db.resources.filter(isPubliclyVisible),
    });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      rightsStatus?: RightsStatus;
      copyrightOwner?: string;
      licenseType?: string;
      originalSource?: string;
      takedownReason?: string;
    };

    const id = sanitizeText(body.id, 80);
    if (!id) {
      return NextResponse.json(
        { error: "Resource id is required." },
        { status: 400 }
      );
    }

    if (
      body.rightsStatus &&
      !VALID_RIGHTS_STATUSES.has(body.rightsStatus)
    ) {
      return NextResponse.json(
        { error: "Invalid rightsStatus value." },
        { status: 400 }
      );
    }

    const db = await readServerDb();
    const target = db.resources.find((r) => r.id === id);
    if (!target) {
      return NextResponse.json(
        { error: "Resource not found." },
        { status: 404 }
      );
    }

    if (body.rightsStatus) target.rightsStatus = body.rightsStatus;
    if (body.copyrightOwner !== undefined) {
      target.copyrightOwner =
        sanitizeText(body.copyrightOwner, 120) || undefined;
    }
    if (body.licenseType !== undefined) {
      target.licenseType = sanitizeText(body.licenseType, 80) || undefined;
    }
    if (body.originalSource !== undefined) {
      target.originalSource =
        sanitizeText(body.originalSource, 160) || undefined;
    }
    if (body.takedownReason !== undefined) {
      target.takedownReason =
        sanitizeText(body.takedownReason, 240) || undefined;
    }
    target.lastReviewedAt = new Date().toISOString().slice(0, 10);

    db.auditLogs = [
      createAuditEntry(
        session.email,
        "RESOURCE_RIGHTS_UPDATED",
        target.id,
        `Updated "${target.title}" rightsStatus to ${target.rightsStatus}`
      ),
      ...(db.auditLogs ?? []),
    ];

    await writeServerDb(db);

    return NextResponse.json({
      resource: target,
      resources: db.resources,
    });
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
    return NextResponse.json({ error: "Missing resource id" }, { status: 400 });
  }

  const db = await readServerDb();
  const removed = db.resources.find((r) => r.id === id);
  db.resources = db.resources.filter((r) => r.id !== id);
  db.auditLogs = [
    createAuditEntry(
      session.email,
      "RESOURCE_DELETED",
      id,
      `Deleted "${removed?.title || id}"`
    ),
    ...(db.auditLogs ?? []),
  ];
  await writeServerDb(db);

  return NextResponse.json({
    resources: db.resources.filter(isPubliclyVisible),
  });
}
