import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { readServerDb, writeServerDb, type ContactMessage } from "@/lib/serverDb";

// Kept strictly on the server — never exposed to the client bundle
const RECIPIENT_EMAIL =
  process.env.CONTACT_RECIPIENT_EMAIL || "push9338@gmail.com";

interface ContactPayload {
  name?: string;
  email?: string;
  type?: string;
  subject?: string;
  message?: string;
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
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const senderEmail = (body.email ?? "").trim();
    const type = (body.type ?? "General Inquiry").trim();
    const subject = (body.subject ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !senderEmail || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    const emailSubject = `[Quantiqora - ${type}] ${subject || `Message from ${name}`}`;

    // Save to server store / Admin Inbox
    const entry: ContactMessage = {
      id: `msg-${Date.now()}`,
      name,
      email: senderEmail,
      type,
      subject: subject || "N/A",
      message,
      createdAt: new Date().toISOString(),
    };

    const db = await readServerDb();
    db.messages = [entry, ...(db.messages ?? [])];
    await writeServerDb(db);

    // 1. Send via Resend if RESEND_API_KEY is configured
    if (process.env.RESEND_API_KEY) {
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
          text: `Name: ${name}\nSender Email: ${senderEmail}\nType: ${type}\nSubject: ${subject}\n\nMessage:\n${message}`,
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

    // 2. Return public Web3Forms accessKey for browser-originated delivery
    // (Web3Forms blocks server-side Worker IPs via bot protection; the UUID never exposes recipient email)
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      return NextResponse.json({
        success: true,
        deliveredBy: "web3forms-client",
        web3formsKey: process.env.WEB3FORMS_ACCESS_KEY,
        emailSubject,
        message: "Sending message...",
      });
    }

    // 3. Fallback: Saved in Admin Inbox (/admin) without external rate-limit failure
    return NextResponse.json({
      success: true,
      deliveredBy: "inbox",
      message:
        "Message received! Our team will review your submission shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please check your details and try again." },
      { status: 400 }
    );
  }
}
