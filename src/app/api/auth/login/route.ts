import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, AUTH_COOKIE_MAX_AGE, AUTH_TIMEOUT_MS, DEV_FAKE_USER } from "@/lib/auth";

const API_URL = process.env.API_URL || "http://localhost:5000";

export async function POST(request: Request) {
  let body: { username?: string; password?: string; captchaToken?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, user: null, error: "Invalid request body" },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      return NextResponse.json(
        { success: false, user: null, error: data.error || "Login failed" },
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
        maxAge: AUTH_COOKIE_MAX_AGE,
        path: "/",
      });
    }

    // Return user without token
    return NextResponse.json({
      success: true,
      user: data.user,
      error: null,
    });
  } catch {
    // Dev fallback: fake login when backend is unavailable
    if (process.env.NODE_ENV === "development") {
      const cookieStore = await cookies();
      cookieStore.set(AUTH_COOKIE_NAME, "dev-fake-token", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: AUTH_COOKIE_MAX_AGE,
        path: "/",
      });
      return NextResponse.json({
        success: true,
        user: { ...DEV_FAKE_USER, accountName: body.username || DEV_FAKE_USER.accountName },
        error: null,
      });
    }

    return NextResponse.json(
      { success: false, user: null, error: "Internal server error" },
      { status: 500 },
    );
  }
}
