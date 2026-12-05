import { NextResponse } from "next/server";
import { authenticatedProxy, errorResponse, readJsonBody } from "@/lib/http/proxy";
import type { ShopAnalyticsEvent } from "@/features/shop/shop-api";

const allowedEvents = new Set<ShopAnalyticsEvent>([
  "shop_viewed",
  "buy_coins_clicked",
]);

export async function POST(request: Request) {
  const body = await readJsonBody<{
    eventType?: string;
    metadata?: Record<string, unknown>;
  }>(request);

  if (!body || typeof body.eventType !== "string") {
    return errorResponse("Invalid request body", 400);
  }

  const eventType = body.eventType.trim() as ShopAnalyticsEvent;
  if (!allowedEvents.has(eventType)) {
    return errorResponse("Invalid analytics event", 400);
  }

  try {
    const result = await authenticatedProxy("POST", "/api/shop/analytics", {
      eventType,
      metadata: body.metadata && typeof body.metadata === "object" ? body.metadata : undefined,
    });
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return errorResponse((data.error as string) || "Analytics tracking failed", res.status);
    }

    return NextResponse.json(data);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
