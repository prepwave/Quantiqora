import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  createAuditEntry,
  readServerDb,
  writeServerDb,
  type ContactMessage,
} from "@/lib/serverDb";
import {
  checkRateLimit,
  getClientIp,
  isSameOriginRequest,
  isValidEmail,
  sanitizeText,
} from "@/lib/security";
import { parseGoogleDriveUrl } from "@/lib/drive";

// Kept strictly on the server — never exposed to the client bundle
const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT_EMAIL || "";

interface ContactPayload {
  name?: string;
  email?: string;
  type?: string;
  subject?: string;
  message?: string;
  driveUrl?: string;
  copyrightDeclared?: boolean;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readServerDb();
  return NextResponse.json({ messages: db.messages ?? [] });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, 8, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many submissions. Please wait ${limit.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  try {
    const body = (await request.json()) as ContactPayload;
    const name = sanitizeText(body.name, 100);
    const senderEmail = sanitizeText(body.email, 160).toLowerCase();
    const type = sanitizeText(body.type || "General Inquiry", 80);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeText(body.message, 2000);
    const driveUrlRaw =
      typeof body.driveUrl === "string" ? body.driveUrl.trim() : "";
    const copyrightDeclared = Boolean(body.copyrightDeclared);

    if (!name || !senderEmail || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    if (!isValidEmail(senderEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const isResourceSubmission = type
      .toLowerCase()
      .includes("submit google drive");

    if (driveUrlRaw) {
      const parsedDrive = parseGoogleDriveUrl(driveUrlRaw);
      if (!parsedDrive.isValid) {
        return NextResponse.json(
          {
            error:
              parsedDrive.reason ||
              "Please enter a valid Google Drive file or folder URL.",
          },
          { status: 400 }
        );
      }
    }

    if (isResourceSubmission && !copyrightDeclared) {
      return NextResponse.json(
        {
          error:
            "Please check the contributor copyright declaration before submitting study material.",
        },
        { status: 400 }
      );
    }

    const emailSubject = `[Quantiqora - ${type}] ${subject || `Message from ${name}`}`;

    const entry: ContactMessage = {
      id: `msg-${Date.now()}`,
      name,
      email: senderEmail,
      type,
      subject: subject || "N/A",
      message,
      driveUrl: driveUrlRaw || undefined,
      copyrightDeclared: isResourceSubmission ? copyrightDeclared : undefined,
      moderationStatus: isResourceSubmission ? "PENDING_REVIEW" : undefined,
      createdAt: new Date().toISOString(),
    };

    const db = await readServerDb();
    db.messages = [entry, ...(db.messages ?? [])];
    db.auditLogs = [
      createAuditEntry(
        senderEmail,
        isResourceSubmission ? "CONTRIBUTION_SUBMITTED" : "CONTACT_SUBMITTED",
        entry.id,
        `Submitted ${type}: "${entry.subject}"`
      ),
      ...(db.auditLogs ?? []),
    ];
    await writeServerDb(db);

    if (process.env.RESEND_API_KEY && RECIPIENT_EMAIL) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Quantiqora Contact <onboarding@resend.dev>",
          to: [RECIPIENT_EMAIL],
          reply_to: senderEmail,
          subject: emailSubject,
          text: `Name: ${name}\nSender Email: ${senderEmail}\nType: ${type}\nSubject: ${subject}\nDrive URL: ${driveUrlRaw || "N/A"}\n\nMessage:\n${message}`,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({
          success: true,
          deliveredBy: "resend",
          message: "Message sent successfully! We will get back to you soon.",
        });
      }
    }

    if (process.env.WEB3FORMS_ACCESS_KEY) {
      return NextResponse.json({
        success: true,
        deliveredBy: "web3forms-client",
        web3formsKey: process.env.WEB3FORMS_ACCESS_KEY,
        emailSubject,
        message: "Sending message...",
      });
    }

    return NextResponse.json({
      success: true,
      deliveredBy: "inbox",
      message: isResourceSubmission
        ? "Submission received and queued for admin rights & quality review."
        : "Message received! Our team will review your submission shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please check your details and try again." },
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
      moderationStatus?: "PENDING_REVIEW" | "APPROVED" | "REJECTED";
    };

    const id = sanitizeText(body.id, 80);
    if (!id || !body.moderationStatus) {
      return NextResponse.json(
        { error: "Message id and moderationStatus are required." },
        { status: 400 }
      );
    }

    const db = await readServerDb();
    const msg = (db.messages ?? []).find((m) => m.id === id);
    if (!msg) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    msg.moderationStatus = body.moderationStatus;
    db.auditLogs = [
      createAuditEntry(
        session.email,
        "SUBMISSION_MODERATED",
        msg.id,
        `Marked submission "${msg.subject}" as ${msg.moderationStatus}`
      ),
      ...(db.auditLogs ?? []),
    ];
    await writeServerDb(db);

    return NextResponse.json({ message: msg, messages: db.messages });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
