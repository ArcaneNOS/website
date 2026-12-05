import { requestJson } from "@/lib/http/client";
import type { ReferralOverviewResponse } from "@/features/referrals/types";

export async function fetchReferralOverview(): Promise<ReferralOverviewResponse> {
  return requestJson("/api/referrals/overview", { errorMessage: "Failed to fetch referral overview" });
}
