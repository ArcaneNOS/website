import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  AUTH_COOKIE_MAX_AGE,
  AUTH_TIMEOUT_MS,
} from "@/features/auth/auth";
import { getApiBaseUrl } from "@/lib/http/backend";

export async function POST(request: Request) {
  let body: { username?: string; password?: string; captchaToken?: string; rememberMe?: boolean; twoFactorCode?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, user: null, error: "Invalid request body" },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(`${getApiBaseUrl()}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      return NextResponse.json(
        {
          success: false,
          user: null,
          error: data.error || "Login failed",
          requiresTwoFactor: Boolean(data.requiresTwoFactor),
        },
        { status: res.status >= 400 ? res.status : 401 },
      );
    }

    // Store token in httpOnly cookie
    if (data.token) {
      const cookieStore = await cookies();
      cookieStore.set(AUTH_COOKIE_NAME, data.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        ...(body.rememberMe ? { maxAge: AUTH_COOKIE_MAX_AGE } : {}),
        path: "/",
      });
    }

    // Return user without token
    return NextResponse.json({
      success: true,
      user: data.user,
      error: null,
      requiresTwoFactor: false,
    });
  } catch {
    return NextResponse.json(
      { success: false, user: null, error: "Internal server error" },
      { status: 500 },
    );
  }
}
