import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { API_URL } from "@/lib/api";
import { AUTH_COOKIE_NAME, AUTH_TIMEOUT_MS } from "@/lib/auth";
import { errorResponse, plainErrorResponse } from "@/lib/api-proxy";

// Binary proxy: streams the PDF rendered by the backend instead of parsing JSON
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^\d{1,18}$/.test(id)) {
    return plainErrorResponse("Invalid invoice id", 400);
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) {
    return errorResponse("Not authenticated", 401);
  }

  try {
    const res = await fetch(`${API_URL}/api/shop/invoices/${id}/pdf`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
    });

    if (!res.ok || !res.body) {
      return plainErrorResponse(
        res.status === 404 ? "Invoice not found" : "Failed to fetch invoice",
        res.status,
      );
    }

    return new NextResponse(res.body, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          res.headers.get("content-disposition") ?? `attachment; filename="invoice-${id}.pdf"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return plainErrorResponse("Internal server error", 500);
  }
}
