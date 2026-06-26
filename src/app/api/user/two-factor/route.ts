import { NextResponse } from "next/server";
import { authenticatedProxy, errorResponse } from "@/lib/api-proxy";

export async function GET() {
  try {
    const result = await authenticatedProxy("GET", "/api/user/two-factor");
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok || !data.success) {
      return errorResponse(
        (data.error as string) || "Failed to load two-factor status",
        res.status >= 400 ? res.status : 400,
      );
    }

    return NextResponse.json({
      success: true,
      enabled: Boolean(data.enabled),
    });
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
