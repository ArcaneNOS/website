import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API_URL = process.env.API_URL || "http://localhost:5000";
const COOKIE_NAME = "auth-token";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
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
      cookieStore.set(COOKIE_NAME, data.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: COOKIE_MAX_AGE,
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
    return NextResponse.json(
      { success: false, user: null, error: "Internal server error" },
      { status: 500 },
    );
  }
}
