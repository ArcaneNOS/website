import type { ReferralOverviewResponse } from "@/types/api";

export async function fetchReferralOverview(): Promise<ReferralOverviewResponse> {
  const res = await fetch("/api/referrals/overview", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch referral overview: ${res.status}`);
  }

  return res.json();
}
