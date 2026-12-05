import { NextResponse } from "next/server";
import { isValidCheckoutItem } from "@/features/billing/packages";
import { authenticatedProxy, errorResponse, readJsonBody } from "@/lib/http/proxy";

export async function POST(request: Request) {
  const body = await readJsonBody<{
    packageId?: number;
    items?: Array<{ packageId?: number; quantity?: number }>;
    provider?: string;
  }>(request);
  if (!body) {
    return errorResponse("Invalid request body", 400);
  }

  const hasLegacyPackage = typeof body.packageId === "number" && Number.isSafeInteger(body.packageId) && body.packageId > 0;
  const hasCartItems = Array.isArray(body.items) && body.items.length > 0;
  const provider = typeof body.provider === "string"
    ? body.provider.trim().toLowerCase()
    : "stripe";

  if (provider !== "stripe") {
    return errorResponse("Invalid payment provider", 400);
  }

  if (!hasLegacyPackage && !hasCartItems) {
    return errorResponse("At least one package is required", 400);
  }

  if (hasCartItems && !body.items?.every(isValidCheckoutItem)) {
    return errorResponse("Invalid cart item", 400);
  }

  try {
    const result = await authenticatedProxy("POST", "/api/shop/checkout", {
      ...body,
      provider,
    });
    if (result instanceof NextResponse) return result;
    const { res, data } = result;

    if (!res.ok) {
      return errorResponse((data.error as string) || "Checkout failed", res.status);
    }

    return NextResponse.json(data);
  } catch (err) {
    const message = err instanceof SyntaxError
      ? "Payment processing error"
      : "Internal server error";
    return errorResponse(message, 500);
  }
}
