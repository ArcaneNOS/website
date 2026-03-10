import { apiGet } from "@/lib/api";
import type { StatusResponse } from "@/types/api";

export async function getServerStatus(): Promise<StatusResponse> {
  return apiGet<StatusResponse>("/api/status");
}
