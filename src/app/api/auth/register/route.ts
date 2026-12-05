import { NextResponse } from "next/server";
import { errorResponse } from "@/lib/http/proxy";
import { getApiBaseUrl } from "@/lib/http/backend";

function getClientIp(request: Request) {
  return request.headers.get("cf-connecting-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || request.headers.get("x-real-ip")
    || null;
}

function buildBackendHeaders(request: Request) {
  const headers = new Headers({ "Content-Type": "application/json" });
  const clientIp = getClientIp(request);

  if (clientIp) {
    headers.set("CF-Connecting-IP", clientIp);
    headers.set("X-Forwarded-For", clientIp);
    headers.set("X-ClientId", clientIp);
  }

  return headers;
}

async function postRegistration(body: unknown, headers: Headers) {
  const res = await fetch(`${getApiBaseUrl()}/api/auth/register`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  let data: { success?: boolean; error?: string } | null = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  return {
    res,
    data,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const headers = buildBackendHeaders(request);
    const { res, data } = await postRegistration(body, headers);

    if (res.status === 429) {
      return errorResponse("Too many registration attempts. Please wait a minute and try again.", 429);
    }

    if (!res.ok || !data?.success) {
      return errorResponse(data?.error || "Registration failed", res.status >= 400 ? res.status : 400);
    }

    return NextResponse.json({
      success: true,
      error: null,
    });
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
