import { NextResponse } from "next/server";
import { authenticatedProxy } from "@/lib/api-proxy";
import { normalizePrize, normalizeWheelSlices } from "@/lib/wheel-utils";

export async function POST(request: Request) {
  let body: { characterId?: number; useFreeSpin?: boolean };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 },
    );
  }

  try {
    const result = await authenticatedProxy("POST", "/api/wheel/spin", body);
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: data.error || "Spin failed" },
        { status: res.status },
      );
    }

    if (data.prize) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data.prize = normalizePrize(data.prize as any);
    }
    if (data.slices) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data.slices = normalizeWheelSlices(data.slices as any[]);
    }
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
