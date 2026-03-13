import { NextResponse } from "next/server";
import { API_URL } from "@/lib/api";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ vnum: string }> },
) {
  const { vnum } = await params;
  const { searchParams } = new URL(request.url);
  const lang = searchParams.get("lang") || "en";

  try {
    const res = await fetch(`${API_URL}/api/items/${vnum}?lang=${lang}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: data.error || "Failed to fetch item info" },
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
