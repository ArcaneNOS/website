import { NextResponse } from "next/server";
import { authenticatedProxy, errorResponse, readJsonBody } from "@/lib/http/proxy";
import { normalizePrize, normalizeWheelSlices } from "@/features/wheel/wheel-utils";

export async function POST(request: Request) {
  const body = await readJsonBody<{ characterId?: number; useFreeSpin?: boolean }>(request);
  if (!body) {
    return errorResponse("Invalid request body", 400);
  }

  try {
    const result = await authenticatedProxy("POST", "/api/wheel/spin", body);
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return errorResponse((data.error as string) || "Spin failed", res.status);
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
    return errorResponse("Internal server error", 500);
  }
}
