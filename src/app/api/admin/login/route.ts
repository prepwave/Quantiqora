import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_EMAIL,
  createAdminSessionToken,
  verifyAdminCredentials,
} from "@/lib/adminAuth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = body.email ?? "";
    const password = body.password ?? "";

    if (!verifyAdminCredentials(email, password)) {
      const normalizedEmail = email.trim().toLowerCase();
      const message =
        normalizedEmail !== ADMIN_EMAIL
          ? `Unauthorized: Only ${ADMIN_EMAIL} is allowed as admin.`
          : "Unauthorized: Incorrect password. Check with the Show Password button.";
      return NextResponse.json({ error: message }, { status: 401 });
    }

    const token = createAdminSessionToken(ADMIN_EMAIL);
    const response = NextResponse.json({
      authenticated: true,
      email: ADMIN_EMAIL,
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
