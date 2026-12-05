import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, AUTH_TIMEOUT_MS } from "@/features/auth/auth";
import { getApiBaseUrl } from "@/lib/http/backend";

interface ProxyResult {
  res: Response;
  data: Record<string, unknown>;
}

const PROXY_TIMEOUT_MS = 10_000;

export function errorResponse(error: string, status: number): NextResponse {
  return NextResponse.json({ success: false, error }, { status });
}

export function plainErrorResponse(error: string, status: number): NextResponse {
  return NextResponse.json({ error }, { status });
}

export async function readJsonBody<T>(request: Request): Promise<T | null> {
  try {
    return (await request.json()) as T;
  } catch {
    return null;
  }
}

export async function publicProxyGet(
  backendPath: string,
  errorMessage: string,
  options: { successFlagOnError?: boolean; cacheControl?: string } = {},
): Promise<NextResponse> {
  const toError = options.successFlagOnError ? errorResponse : plainErrorResponse;

  try {
    const res = await fetch(`${getApiBaseUrl()}${backendPath}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(PROXY_TIMEOUT_MS),
    });

    const data = parseProxyData(await res.text(), res);

    if (!res.ok) {
      return toError((data.error as string) || errorMessage, res.status);
    }

    return NextResponse.json(
      data,
      options.cacheControl ? { headers: { "Cache-Control": options.cacheControl } } : undefined,
    );
  } catch {
    return toError("Internal server error", 500);
  }
}

function parseProxyData(text: string, res: Response): Record<string, unknown> {
  if (!text.trim()) {
    return {};
  }

  try {
    const data: unknown = JSON.parse(text);
    return data && typeof data === "object"
      ? (data as Record<string, unknown>)
      : { value: data };
  } catch {
    return { error: res.statusText || text };
  }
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

  const res = await fetch(`${getApiBaseUrl()}${backendPath}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    ...(body !== undefined && { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
  });

  const text = await res.text();
  const data = parseProxyData(text, res);
  return { res, data };
}
