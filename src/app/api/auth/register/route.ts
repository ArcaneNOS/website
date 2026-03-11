import { NextResponse } from "next/server";

const API_URL = process.env.API_URL || "http://localhost:5000";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      return NextResponse.json(
        { success: false, error: data.error || "Registration failed" },
        { status: res.status >= 400 ? res.status : 400 },
      );
    }

    return NextResponse.json({
      success: true,
      error: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
