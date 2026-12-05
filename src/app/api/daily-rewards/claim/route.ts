import { NextResponse } from "next/server";
import { authenticatedProxy, errorResponse, readJsonBody } from "@/lib/http/proxy";
import { normalizeDailyRewardsStatus } from "@/features/daily-rewards/daily-rewards";

export async function POST(request: Request) {
  try {
    const body = await readJsonBody<{ characterId?: unknown }>(request);
    const characterId = Number(body?.characterId);

    if (!Number.isFinite(characterId) || characterId <= 0) {
      return errorResponse("Character ID is required", 400);
    }

    const result = await authenticatedProxy("POST", "/api/daily-rewards/claim", { characterId });
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return errorResponse((data.error as string) || "Claim failed", res.status);
    }

    const rawStatus = data.status && typeof data.status === "object"
      ? (data.status as Record<string, unknown>)
      : data;

    return NextResponse.json({
      ...data,
      success: typeof data.success === "boolean" ? data.success : true,
      status: normalizeDailyRewardsStatus(rawStatus),
    });
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
