import { NextResponse } from "next/server";
import { authenticatedProxy, errorResponse, readJsonBody } from "@/lib/api-proxy";

export async function PUT(request: Request) {
  const body = await readJsonBody<{ currentPassword?: string; newPassword?: string }>(request);
  if (!body) {
    return errorResponse("Invalid request body", 400);
  }

  try {
    const result = await authenticatedProxy("PUT", "/api/user/password", body);
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok || !data.success) {
      return errorResponse(
        (data.error as string) || "Password change failed",
        res.status >= 400 ? res.status : 400,
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
