import { NextResponse } from "next/server";
import { authenticatedProxy, errorResponse, readJsonBody } from "@/lib/api-proxy";

export async function POST(request: Request) {
  const body = await readJsonBody<{ password?: string }>(request);
  if (!body) {
    return errorResponse("Invalid request body", 400);
  }

  try {
    const result = await authenticatedProxy("POST", "/api/user/two-factor/setup", body);
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok || !data.success) {
      return errorResponse(
        (data.error as string) || "Two-factor setup failed",
        res.status >= 400 ? res.status : 400,
      );
    }

    return NextResponse.json({
      success: true,
      secret: data.secret,
      provisioningUri: data.provisioningUri,
    });
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
