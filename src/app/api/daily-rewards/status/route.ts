import { NextResponse } from "next/server";
import { authenticatedProxy, plainErrorResponse } from "@/lib/http/proxy";
import { normalizeDailyRewardsStatus } from "@/features/daily-rewards/daily-rewards";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const characterId = Number(searchParams.get("characterId"));

    if (!Number.isFinite(characterId) || characterId <= 0) {
      return plainErrorResponse("Character ID is required", 400);
    }

    const result = await authenticatedProxy("GET", `/api/daily-rewards/status?characterId=${characterId}`);
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return plainErrorResponse((data.error as string) || "Failed to fetch daily rewards", res.status);
    }

    return NextResponse.json(normalizeDailyRewardsStatus(data));
  } catch {
    return plainErrorResponse("Internal server error", 500);
  }
}
