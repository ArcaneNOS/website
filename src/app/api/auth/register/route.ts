import { NextResponse } from "next/server";
import { errorResponse } from "@/lib/api-proxy";
import { API_URL } from "@/lib/api";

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
      return errorResponse(data.error || "Registration failed", res.status >= 400 ? res.status : 400);
    }

    return NextResponse.json({
      success: true,
      error: null,
    });
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
