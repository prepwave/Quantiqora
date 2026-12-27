import crypto from "crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  createAuditEntry,
  readServerDb,
  writeServerDb,
  type UpiOrder,
} from "@/lib/serverDb";
import {
  checkRateLimit,
  getClientIp,
  isSameOriginRequest,
  sanitizeText,
} from "@/lib/security";

function generateAccessCode(): string {
  return `PW-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const utr = (searchParams.get("utr") ?? "").trim().toUpperCase();
  const accessCode = (searchParams.get("accessCode") ?? "").trim().toUpperCase();

  const db = await readServerDb();

  // Public student PDF unlock check using UTR + Admin-approved Access Code
  if (utr && accessCode) {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`upi-unlock:${ip}`, 15, 10 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many unlock attempts. Please wait a few minutes." },
        { status: 429 }
      );
    }

    const order = (db.upiOrders ?? []).find(
      (o) =>
        o.utrNumber.toUpperCase() === utr &&
        o.status === "APPROVED" &&
        o.accessCode.toUpperCase() === accessCode
    );

    if (!order) {
      return NextResponse.json(
        { error: "Invalid UTR / Access Code, or payment is still pending verification." },
        { status: 404 }
      );
    }

    const item = (db.prepwaveItems ?? []).find((i) => i.id === order.itemId);
    if (!item || !item.pdfUrl) {
      return NextResponse.json(
        { error: "PDF link is currently unavailable for this item." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      unlocked: true,
      itemTitle: item.title,
      pdfUrl: item.pdfUrl,
    });
  }

  // Admin-only full order list
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ orders: db.upiOrders ?? [] });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }

  const ip = getClientIp(request);
  const rl = checkRateLimit(`upi-order:${ip}`, 10, 15 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  try {
    const body = (await request.json()) as {
      itemId?: string;
      buyerName?: string;
      buyerContact?: string;
      utrNumber?: string;
    };

    const itemId = (body.itemId ?? "").trim();
    const buyerName = sanitizeText(body.buyerName ?? "", 100);
    const buyerContact = sanitizeText(body.buyerContact ?? "", 120);
    const utrNumber = (body.utrNumber ?? "").trim().replace(/\s+/g, "");

    if (!itemId || !buyerName || !buyerContact) {
      return NextResponse.json(
        { error: "Name, Email/WhatsApp contact, and item ID are required." },
        { status: 400 }
      );
    }

    if (!/^[A-Za-z0-9]{10,24}$/.test(utrNumber)) {
      return NextResponse.json(
        { error: "Please enter a valid 12-digit UPI UTR / Transaction Reference ID." },
        { status: 400 }
      );
    }

    const db = await readServerDb();
    const item = (db.prepwaveItems ?? []).find(
      (i) => i.id === itemId && i.published
    );
    if (!item || item.priceInr <= 0) {
      return NextResponse.json(
        { error: "Selected paid resource was not found." },
        { status: 404 }
      );
    }

    const duplicate = (db.upiOrders ?? []).some(
      (o) =>
        o.utrNumber.toUpperCase() === utrNumber.toUpperCase() &&
        o.itemId === itemId
    );
    if (duplicate) {
      return NextResponse.json(
        { error: "This UTR number has already been submitted for this PDF." },
        { status: 409 }
      );
    }

    const order: UpiOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}-${Math.random()
        .toString(36)
        .slice(2, 5)
        .toUpperCase()}`,
      itemId: item.id,
      itemTitle: item.title,
      amountInr: item.priceInr,
      buyerName,
      buyerContact,
      utrNumber: utrNumber.toUpperCase(),
      status: "PENDING_VERIFICATION",
      accessCode: "",
      createdAt: new Date().toISOString(),
    };

    const nextOrders = [order, ...(db.upiOrders ?? [])];
    await writeServerDb({ ...db, upiOrders: nextOrders });

    return NextResponse.json(
      {
        order: {
          id: order.id,
          utrNumber: order.utrNumber,
          status: order.status,
          amountInr: order.amountInr,
        },
        message:
          "UTR submitted! Pushpendra Singh will verify your direct UPI payment and send/activate your Access Code.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      action?: "approve" | "reject";
      reviewNote?: string;
    };

    const id = (body.id ?? "").trim();
    const action = body.action;
    if (!id || (action !== "approve" && action !== "reject")) {
      return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
    }

    const db = await readServerDb();
    const orders = db.upiOrders ?? [];
    const target = orders.find((o) => o.id === id);
    if (!target) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const accessCode =
      action === "approve"
        ? target.accessCode || generateAccessCode()
        : "";
    const status: UpiOrder["status"] =
      action === "approve" ? "APPROVED" : "REJECTED";
    const reviewNote = sanitizeText(body.reviewNote ?? "", 300);

    const nextOrders = orders.map((o) =>
      o.id === id
        ? {
            ...o,
            status,
            accessCode,
            reviewedAt: new Date().toISOString(),
            reviewNote,
          }
        : o
    );

    const nextLogs = [
      createAuditEntry(
        session.email,
        action === "approve" ? "UPI_ORDER_APPROVED" : "UPI_ORDER_REJECTED",
        id,
        `UTR=${target.utrNumber} | Buyer=${target.buyerName} | ₹${target.amountInr}`
      ),
      ...(db.auditLogs ?? []),
    ].slice(0, 500);

    await writeServerDb({
      ...db,
      upiOrders: nextOrders,
      auditLogs: nextLogs,
    });

    return NextResponse.json({ ok: true, status, accessCode });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
