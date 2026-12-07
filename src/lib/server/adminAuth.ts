import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "aethel_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

function getExpectedAdminPassword(): string | null {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  if (configured && configured.length > 0) return configured;

  // Local development convenience only; production requires ADMIN_PASSWORD in environment variables
  if (process.env.NODE_ENV !== "production") {
    return "aethel-admin";
  }

  return null;
}

export function isAdminConfigured(): boolean {
  return getExpectedAdminPassword() !== null;
}

function getSigningKey(): Buffer | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim() || getExpectedAdminPassword();
  if (!secret) return null;
  return crypto.createHash("sha256").update(`aethel-admin-key:${secret}`).digest();
}

export function verifyAdminPassword(input: string): { valid: boolean; configured: boolean } {
  const expected = getExpectedAdminPassword();
  if (!expected) {
    return { valid: false, configured: false };
  }

  const expectedHash = crypto.createHash("sha256").update(expected).digest();
  const inputHash = crypto.createHash("sha256").update(input).digest();

  return {
    valid: crypto.timingSafeEqual(expectedHash, inputHash),
    configured: true,
  };
}

export function createAdminSessionToken(): string {
  const key = getSigningKey();
  if (!key) throw new Error("ADMIN_NOT_CONFIGURED");

  const payload = {
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    nonce: crypto.randomBytes(12).toString("hex"),
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", key).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const key = getSigningKey();
  if (!key) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return false;

  const expectedSig = crypto.createHmac("sha256", key).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as {
      exp?: number;
    };
    return typeof parsed.exp === "number" && parsed.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export function getAdminCookieOptions(isHttps: boolean) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isHttps,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
