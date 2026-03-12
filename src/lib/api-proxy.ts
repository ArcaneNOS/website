import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, AUTH_TIMEOUT_MS } from "@/lib/auth";
import { API_URL } from "@/lib/api";

interface ProxyResult {
  res: Response;
  data: Record<string, unknown>;
}

export async function authenticatedProxy(
  method: "GET" | "POST" | "PUT" | "DELETE",
  backendPath: string,
  body?: unknown,
): Promise<ProxyResult | NextResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json(
      { success: false, error: "Not authenticated" },
      { status: 401 },
    );
  }

  const res = await fetch(`${API_URL}${backendPath}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    ...(body !== undefined && { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
  });

  const data = await res.json();
  return { res, data };
}
