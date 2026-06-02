import { NextResponse } from "next/server";
import { authenticatedProxy } from "@/lib/api-proxy";
import { normalizeDailyRewardsStatus } from "@/lib/daily-rewards";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const characterId = Number((body as { characterId?: unknown } | null)?.characterId);

    if (!Number.isFinite(characterId) || characterId <= 0) {
      return NextResponse.json(
        { success: false, error: "Character ID is required" },
        { status: 400 },
      );
    }

    const result = await authenticatedProxy("POST", "/api/daily-rewards/claim", { characterId });
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: (data.error as string) || "Claim failed" },
        { status: res.status },
      );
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
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
