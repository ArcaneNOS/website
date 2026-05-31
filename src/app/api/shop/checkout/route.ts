import { NextResponse } from "next/server";
import { authenticatedProxy } from "@/lib/api-proxy";

export async function POST(request: Request) {
  let body: {
    packageId?: number;
    items?: Array<{ packageId?: number; quantity?: number }>;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 },
    );
  }

  const hasLegacyPackage = typeof body.packageId === "number" && body.packageId > 0;
  const hasCartItems = Array.isArray(body.items) && body.items.length > 0;

  if (!hasLegacyPackage && !hasCartItems) {
    return NextResponse.json(
      { success: false, error: "At least one package is required" },
      { status: 400 },
    );
  }

  if (hasCartItems) {
    const invalidItem = body.items?.some((item) =>
      !Number.isInteger(item.packageId) ||
      !Number.isInteger(item.quantity) ||
      item.packageId! <= 0 ||
      item.quantity! <= 0 ||
      item.quantity! > 99
    );

    if (invalidItem) {
      return NextResponse.json(
        { success: false, error: "Invalid cart item" },
        { status: 400 },
      );
    }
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
