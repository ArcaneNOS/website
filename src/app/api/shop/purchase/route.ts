import { NextResponse } from "next/server";
import { authenticatedProxy } from "@/lib/api-proxy";

export async function POST(request: Request) {
  let body: { vnum?: number; characterId?: number; quantity?: number };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 },
    );
  }

  if (!body.vnum || !body.characterId || !body.quantity) {
    return NextResponse.json(
      { success: false, error: "vnum, characterId and quantity are required" },
      { status: 400 },
    );
  }

  try {
    const result = await authenticatedProxy("POST", "/api/shop/purchase", body);
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: (data.error as string) || "Purchase failed" },
        { status: res.status },
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
