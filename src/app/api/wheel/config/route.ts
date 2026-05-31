import { NextResponse } from "next/server";
import { authenticatedProxy } from "@/lib/api-proxy";
import { normalizePrizes, normalizeWheelSlices } from "@/lib/wheel-utils";

export async function GET() {
  try {
    const result = await authenticatedProxy("GET", "/api/wheel/config");
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return NextResponse.json(
        { error: data.error || "Failed to fetch wheel config" },
        { status: res.status },
      );
    }

    if (data.prizes) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data.prizes = normalizePrizes(data.prizes as any[]);
    }
    if (data.slices) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data.slices = normalizeWheelSlices(data.slices as any[]);
    }
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
