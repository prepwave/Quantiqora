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

    // 2. Send via Web3Forms if WEB3FORMS_ACCESS_KEY is configured
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: "https://quantiqora.push9338.workers.dev",
          Referer: "https://quantiqora.push9338.workers.dev/contact",
          "User-Agent": "Mozilla/5.0",
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          name,
          email: senderEmail,
          subject: emailSubject,
          message: `Type: ${type}\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (w3Res.ok) {
        return NextResponse.json({
          success: true,
          deliveredBy: "web3forms",
          message: "Message sent successfully! Thank you for contacting Quantiqora.",
        });
      }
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
