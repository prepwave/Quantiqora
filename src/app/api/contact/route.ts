import { NextResponse } from "next/server";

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

    // 1. Use Resend API if RESEND_API_KEY is configured in environment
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
          message: "Message sent successfully! We will get back to you soon.",
        });
      }
    }

    // 2. Fallback: Server-side relay via FormSubmit (keeps recipient email hidden from browser)
    const fsRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: "https://quantiqora.push9338.workers.dev",
          Referer: "https://quantiqora.push9338.workers.dev/contact",
        },
        body: JSON.stringify({
          name,
          email: senderEmail,
          _replyto: senderEmail,
          _subject: emailSubject,
          category: type,
          subject: subject || "N/A",
          message,
          _template: "table",
        }),
      }
    );

    const fsData = (await fsRes.json().catch(() => ({}))) as {
      success?: boolean | string;
      message?: string;
    };

    if (fsRes.ok && (fsData.success === true || fsData.success === "true")) {
      return NextResponse.json({
        success: true,
        message: "Message sent successfully! Thank you for contacting Quantiqora.",
      });
    }

    return NextResponse.json(
      {
        error:
          fsData.message ||
          "Could not deliver message right now. Please try again shortly.",
      },
      { status: 502 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please check your details and try again." },
      { status: 400 }
    );
  }
}
