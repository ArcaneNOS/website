import { NextResponse } from "next/server";
import { errorResponse } from "@/lib/api-proxy";
import { API_URL } from "@/lib/api";

const INVALID_REFERRAL_ERROR = "Invalid referral code";

async function postRegistration(body: unknown) {
  const res = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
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

function hasReferralCode(body: unknown) {
  return typeof body === "object" && body !== null && "referralCode" in body;
}

function withoutReferralCode(body: unknown) {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return body;
  }

  const retryBody: Record<string, unknown> = { ...(body as Record<string, unknown>) };
  delete retryBody.referralCode;
  return retryBody;
}

function shouldRetryWithoutReferral(res: Response, data: { success?: boolean; error?: string } | null, body: unknown) {
  if (!hasReferralCode(body) || (res.ok && data?.success)) {
    return false;
  }

  return data?.error === INVALID_REFERRAL_ERROR || (data === null && res.status >= 500);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    let { res, data } = await postRegistration(body);

    if (shouldRetryWithoutReferral(res, data, body)) {
      ({ res, data } = await postRegistration(withoutReferralCode(body)));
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
