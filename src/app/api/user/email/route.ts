import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, AUTH_TIMEOUT_MS } from "@/lib/auth";

const API_URL = process.env.API_URL || "http://localhost:5000";

export async function PUT(request: Request) {
  let body: { password?: string; newEmail?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 },
    );
  }

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Not authenticated" },
        { status: 401 },
      );
    }

    const res = await fetch(`${API_URL}/api/user/email`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      return NextResponse.json(
        { success: false, error: data.error || "Email change failed" },
        { status: res.status >= 400 ? res.status : 400 },
      );
    }

    return NextResponse.json({
      success: true,
      email: data.email || body.newEmail,
    });
  } catch {
    if (process.env.NODE_ENV === "development") {
      return NextResponse.json({
        success: true,
        email: body.newEmail,
      });
    }

    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
