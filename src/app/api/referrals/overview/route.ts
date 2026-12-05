import { NextResponse } from "next/server";
import { authenticatedProxy, plainErrorResponse } from "@/lib/http/proxy";

export async function GET() {
  try {
    const result = await authenticatedProxy("GET", "/api/referrals/overview");
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return plainErrorResponse((data.error as string) || "Failed to fetch referral overview", res.status);
    }

    return NextResponse.json({
      ...data,
      success: typeof data.success === "boolean" ? data.success : true,
    });
  } catch {
    return plainErrorResponse("Internal server error", 500);
  }
}
