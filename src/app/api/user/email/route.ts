import { NextResponse } from "next/server";
import { authenticatedProxy } from "@/lib/api-proxy";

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
    const result = await authenticatedProxy("PUT", "/api/user/email", body);
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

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
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
