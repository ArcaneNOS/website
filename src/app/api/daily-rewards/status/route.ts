import { NextResponse } from "next/server";
import { authenticatedProxy } from "@/lib/api-proxy";
import { normalizeDailyRewardsStatus } from "@/lib/daily-rewards";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const characterId = Number(searchParams.get("characterId"));

    if (!Number.isFinite(characterId) || characterId <= 0) {
      return NextResponse.json(
        { error: "Character ID is required" },
        { status: 400 },
      );
    }

    const result = await authenticatedProxy("GET", `/api/daily-rewards/status?characterId=${characterId}`);
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return NextResponse.json(
        { error: (data.error as string) || "Failed to fetch daily rewards" },
        { status: res.status },
      );
    }

    return NextResponse.json(normalizeDailyRewardsStatus(data));
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
