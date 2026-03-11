import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, AUTH_TIMEOUT_MS, DEV_FAKE_USER } from "@/lib/auth";

const API_URL = process.env.API_URL || "http://localhost:5000";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json({ user: null });
    }

    const res = await fetch(`${API_URL}/api/auth/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
    });

    if (!res.ok) {
      // Token expired or invalid — clear cookie
      cookieStore.delete(AUTH_COOKIE_NAME);
      return NextResponse.json({ user: null });
    }

    const user = await res.json();
    return NextResponse.json({ user });
  } catch {
    // Dev fallback: return fake user when backend is unavailable
    if (process.env.NODE_ENV === "development") {
      const cookieStore = await cookies();
      const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
      if (token) {
        return NextResponse.json({ user: DEV_FAKE_USER });
      }
    }
    return NextResponse.json({ user: null });
  }
}
