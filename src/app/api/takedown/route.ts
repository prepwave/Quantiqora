import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  createAuditEntry,
  readServerDb,
  writeServerDb,
  type TakedownRequest,
} from "@/lib/serverDb";
import {
  checkRateLimit,
  getClientIp,
  isSameOriginRequest,
  isValidEmail,
  sanitizeText,
} from "@/lib/security";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readServerDb();
  return NextResponse.json({ takedowns: db.takedowns ?? [] });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(`takedown:${ip}`, 5, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${limit.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  try {
    const body = (await request.json()) as {
      claimantName?: string;
      claimantEmail?: string;
      organization?: string;
      resourceIdOrTitle?: string;
      resourceUrl?: string;
      reason?: string;
      evidenceUrl?: string;
      declarationAccepted?: boolean;
    };

    const claimantName = sanitizeText(body.claimantName, 120);
    const claimantEmail = sanitizeText(body.claimantEmail, 160).toLowerCase();
    const organization = sanitizeText(body.organization, 140);
    const resourceIdOrTitle = sanitizeText(body.resourceIdOrTitle, 200);
    const resourceUrl = sanitizeText(body.resourceUrl, 400);
    const reason = sanitizeText(body.reason, 1000);
    const evidenceUrl = sanitizeText(body.evidenceUrl, 400);
    const declarationAccepted = Boolean(body.declarationAccepted);

    if (!claimantName || !claimantEmail || !resourceIdOrTitle || !reason) {
      return NextResponse.json(
        {
          error:
            "Claimant name, email, resource title/ID, and reason are required.",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(claimantEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!declarationAccepted) {
      return NextResponse.json(
        {
          error:
            "You must accept the rights-owner good-faith declaration before submitting.",
        },
        { status: 400 }
      );
    }

    const entry: TakedownRequest = {
      id: `td-${Date.now()}`,
      claimantName,
      claimantEmail,
      organization: organization || undefined,
      resourceIdOrTitle,
      resourceUrl: resourceUrl || undefined,
      reason,
      evidenceUrl: evidenceUrl || undefined,
      declarationAccepted: true,
      status: "OPEN",
      createdAt: new Date().toISOString(),
    };

    const db = await readServerDb();
    db.takedowns = [entry, ...(db.takedowns ?? [])];

    // If the complaint identifies a specific resource ID or exact title, flag it as TAKEDOWN_REQUESTED immediately
    const matched = db.resources.find(
      (r) =>
        r.id === resourceIdOrTitle ||
        r.title.toLowerCase() === resourceIdOrTitle.toLowerCase() ||
        (resourceUrl && r.fileUrl === resourceUrl)
    );

    if (matched) {
      matched.rightsStatus = "TAKEDOWN_REQUESTED";
      matched.takedownReason = reason;
      matched.lastReviewedAt = new Date().toISOString().slice(0, 10);
    }

    db.auditLogs = [
      createAuditEntry(
        claimantEmail,
        "TAKEDOWN_SUBMITTED",
        matched?.id || entry.id,
        `Takedown complaint submitted for "${resourceIdOrTitle}"`
      ),
      ...(db.auditLogs ?? []),
    ];

    await writeServerDb(db);

    return NextResponse.json({
      success: true,
      takedownId: entry.id,
      flaggedResource: Boolean(matched),
      message:
        "Copyright complaint recorded. Our team will review the request and take appropriate action.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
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
      status?: "OPEN" | "REMOVED" | "DISMISSED";
      resourceId?: string;
    };

    const id = sanitizeText(body.id, 80);
    if (!id || !body.status) {
      return NextResponse.json(
        { error: "Takedown id and status are required." },
        { status: 400 }
      );
    }

    const db = await readServerDb();
    const td = (db.takedowns ?? []).find((item) => item.id === id);
    if (!td) {
      return NextResponse.json(
        { error: "Takedown request not found." },
        { status: 404 }
      );
    }

    td.status = body.status;
    td.reviewedAt = new Date().toISOString();
    td.reviewedBy = session.email;

    if (body.resourceId) {
      const target = db.resources.find((r) => r.id === body.resourceId);
      if (target) {
        target.rightsStatus =
          body.status === "REMOVED" ? "REMOVED" : "UNKNOWN_RIGHTS";
        target.lastReviewedAt = new Date().toISOString().slice(0, 10);
      }
    }

    db.auditLogs = [
      createAuditEntry(
        session.email,
        "TAKEDOWN_REVIEWED",
        td.id,
        `Marked takedown "${td.resourceIdOrTitle}" as ${td.status}`
      ),
      ...(db.auditLogs ?? []),
    ];

    await writeServerDb(db);

    return NextResponse.json({ takedown: td, takedowns: db.takedowns });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
