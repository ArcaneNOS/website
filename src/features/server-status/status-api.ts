import type { StatusResponse } from "@/features/server-status/types";

type StatusFetchError = Error & { status?: number };

export async function getServerStatus(): Promise<StatusResponse> {
  const res = await fetch("/api/status", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(3_000),
  });

  if (!res.ok) {
    const error = new Error(
      `Failed to fetch server status: ${res.status}`,
    ) as StatusFetchError;
    error.status = res.status;
    throw error;
  }

  return res.json();
}
