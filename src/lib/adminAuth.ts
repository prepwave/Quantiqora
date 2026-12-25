import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_EMAIL = (
  process.env.ADMIN_EMAIL || "prepwave.pushpendra@gmail.com"
)
  .trim()
  .toLowerCase();

export const ADMIN_COOKIE_NAME = "quantiqora_admin_session";

function getAdminPassword(): string | null {
  const pwd = process.env.ADMIN_PASSWORD?.trim();
  if (pwd) return pwd;
  // Never ship a hardcoded fallback password in production
  if (process.env.NODE_ENV === "production") return null;
  return process.env.DEV_ADMIN_PASSWORD?.trim() || null;
}

function getSessionSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === "production") return null;
  // Ephemeral random secret for local development if env var is not set
  return (globalThis as { __quantiqoraDevSecret?: string })
    .__quantiqoraDevSecret ??= crypto.randomBytes(32).toString("hex");
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(getAdminPassword() && getSessionSecret());
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(
  email: string,
  password: string
): boolean {
  const configuredPassword = getAdminPassword();
  if (!configuredPassword) return false;

  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail !== ADMIN_EMAIL) {
    return false;
  }
  return safeEqual(password.trim(), configuredPassword);
}

export function createAdminSessionToken(email: string): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const payload = {
    email: email.trim().toLowerCase(),
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

export function verifyAdminSessionToken(
  token?: string | null
): { email: string } | null {
  if (!token) return null;
  const secret = getSessionSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  if (!safeEqual(signature, expectedSig)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as { email?: string; exp?: number };

    if (
      !payload.email ||
      payload.email !== ADMIN_EMAIL ||
      !payload.exp ||
      payload.exp < Date.now()
    ) {
      return null;
    }

    return { email: payload.email };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<{ email: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
