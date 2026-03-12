import { NextResponse } from "next/server";
import { authenticatedProxy } from "@/lib/api-proxy";

export async function POST(request: Request) {
  let body: { packageId?: number };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 },
    );
  }

  if (!body.packageId) {
    return NextResponse.json(
      { success: false, error: "Package ID is required" },
      { status: 400 },
    );
  }

  try {
    const result = await authenticatedProxy("POST", "/api/shop/checkout", body);
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: (data.error as string) || "Checkout failed" },
        { status: res.status },
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    const message = err instanceof SyntaxError
      ? "Payment processing error"
      : "Internal server error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
