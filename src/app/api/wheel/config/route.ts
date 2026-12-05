import { NextResponse } from "next/server";
import { authenticatedProxy, plainErrorResponse } from "@/lib/http/proxy";
import { normalizePrizes } from "@/features/wheel/wheel-utils";

export async function GET() {
  try {
    const result = await authenticatedProxy("GET", "/api/wheel/config");
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return plainErrorResponse((data.error as string) || "Failed to fetch wheel config", res.status);
    }

    if (data.prizes) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data.prizes = normalizePrizes(data.prizes as any[]);
    }
    if ("slices" in data) {
      delete data.slices;
    }
    return NextResponse.json(data);
  } catch {
    return plainErrorResponse("Internal server error", 500);
  }
}
