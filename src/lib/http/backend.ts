import { readRuntimeSetting } from "@/lib/runtime-settings";
import { parseBackendUrl } from "./backend-url";

export function getApiBaseUrl(): string {
  return parseBackendUrl(readRuntimeSetting("API_URL"));
}

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");

  const response = await fetch(`${getApiBaseUrl()}${path}`, { ...init, method: "GET", headers });
  if (!response.ok) {
    throw new ApiError(response.status, `API error: ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}
