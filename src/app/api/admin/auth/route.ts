import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/server/rateLimiter";
import {
  ADMIN_COOKIE_NAME,
  getAdminCookieOptions,
  createAdminSessionToken,
  verifyAdminPassword,
} from "@/lib/server/adminAuth";

export const runtime = "nodejs";

function isHttpsRequest(req: NextRequest): boolean {
  const proto = req.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return req.nextUrl.protocol === "https:";
}

export async function POST(req: NextRequest) {
  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "127.0.0.1";

  const rate = checkRateLimit(`admin-auth:${clientIp}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: `Too many login attempts. Retry in ${rate.resetInMinutes} minutes.`,
      },
      { status: 429 }
    );
  }

  let password = "";
  try {
    const body = (await req.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!password) {
    return NextResponse.json(
      { success: false, message: "Passcode is required." },
      { status: 400 }
    );
  }

  const check = verifyAdminPassword(password);
  if (!check.configured) {
    return NextResponse.json(
      {
        success: false,
        message: "ADMIN_PASSWORD is not configured in server environment variables.",
      },
      { status: 503 }
    );
  }

  if (!check.valid) {
    return NextResponse.json(
      { success: false, message: "Invalid admin passcode." },
      { status: 401 }
    );
  }

  const token = createAdminSessionToken();
  const res = NextResponse.json({ success: true }, { status: 200 });
  res.cookies.set(ADMIN_COOKIE_NAME, token, getAdminCookieOptions(isHttpsRequest(req)));
  return res;
}

export async function DELETE(req: NextRequest) {
  const res = NextResponse.json({ success: true }, { status: 200 });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    ...getAdminCookieOptions(isHttpsRequest(req)),
    maxAge: 0,
  });
  return res;
}
