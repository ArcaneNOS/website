import { NextResponse } from "next/server";
import { authenticatedProxy, errorResponse, readJsonBody } from "@/lib/http/proxy";

export async function POST(request: Request) {
  const body = await readJsonBody<{ vnum?: number; characterId?: number; quantity?: number; selectedFairies?: number[] }>(request);
  if (!body) {
    return errorResponse("Invalid request body", 400);
  }

  if (!body.vnum || !body.characterId || !body.quantity) {
    return errorResponse("vnum, characterId and quantity are required", 400);
  }

  try {
    const result = await authenticatedProxy("POST", "/api/shop/purchase", body);
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return errorResponse((data.error as string) || "Purchase failed", res.status);
    }

    return NextResponse.json(data);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
