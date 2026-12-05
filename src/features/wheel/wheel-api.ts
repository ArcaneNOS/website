import { requestJson } from "@/lib/http/client";
import type { WheelConfigResponse, SpinResponse } from "@/features/wheel/types";

export async function fetchWheelConfig(): Promise<WheelConfigResponse> {
  return requestJson("/api/wheel/config", { errorMessage: "Failed to fetch wheel config" });
}

export async function spinWheel(
  characterId: number,
  useFreeSpin: boolean,
): Promise<SpinResponse> {
  return requestJson("/api/wheel/spin", { method: "POST", body: { characterId, useFreeSpin }, errorMessage: "Spin failed" });
}
