import { NextResponse } from "next/server";
import { authenticatedProxy, errorResponse } from "@/lib/http/proxy";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const page = parsePositiveInt(searchParams.get("page"), 1);
  const limit = Math.min(parsePositiveInt(searchParams.get("limit"), 10), 50);

  try {
    const result = await authenticatedProxy(
      "GET",
      `/api/shop/invoices?page=${page}&limit=${limit}`,
    );
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return errorResponse((data.error as string) || "Failed to fetch invoices", res.status);
    }

    return NextResponse.json(data);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}

function parsePositiveInt(value: string | null, fallback: number): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}
