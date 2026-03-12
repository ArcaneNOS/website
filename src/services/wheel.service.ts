import type { WheelConfigResponse, SpinResponse } from "@/types/api";

let cachedConfig: WheelConfigResponse | null = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 60_000;

export async function getWheelConfig(): Promise<WheelConfigResponse> {
  const now = Date.now();
  if (cachedConfig && now - cacheTimestamp < CACHE_TTL_MS) {
    return cachedConfig;
  }

  const res = await fetch("/api/wheel/config", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch wheel config: ${res.status}`);
  }
  const data: WheelConfigResponse = await res.json();
  cachedConfig = data;
  cacheTimestamp = now;
  return data;
}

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
