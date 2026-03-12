import type { WheelConfigResponse, SpinResponse } from "@/types/api";
import { createCachedFetch } from "@/lib/cached-fetch";

async function fetchWheelConfig(): Promise<WheelConfigResponse> {
  const res = await fetch("/api/wheel/config", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch wheel config: ${res.status}`);
  }
  return res.json();
}

export const getWheelConfig = createCachedFetch(fetchWheelConfig);

export async function spinWheel(
  characterId: number,
  jackpotId: number,
  useFreeSpin: boolean,
): Promise<SpinResponse> {
  const res = await fetch("/api/wheel/spin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ characterId, jackpotId, useFreeSpin }),
  });
  if (!res.ok) {
    throw new Error(`Spin failed: ${res.status}`);
  }
  return res.json();
}
