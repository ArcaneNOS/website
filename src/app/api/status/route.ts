import { NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/http/backend";
import type { Server, StatusResponse } from "@/features/server-status/types";

const STATUS_CACHE_SECONDS = readPositiveInt(
  process.env.STATUS_ROUTE_CACHE_SECONDS,
  5,
);
const STATUS_TIMEOUT_MS = readPositiveInt(
  process.env.STATUS_ROUTE_TIMEOUT_MS,
  1_500,
);

function readPositiveInt(
  rawValue: string | undefined,
  fallback: number,
): number {
  const parsed = Number.parseInt(rawValue ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function normalizeServer(server: unknown): Server | null {
  if (!server || typeof server !== "object") {
    return null;
  }

  const candidate = server as {
    name?: unknown;
    status?: unknown;
  };

  if (typeof candidate.name !== "string") {
    return null;
  }

  const name = candidate.name.trim();
  if (!name) {
    return null;
  }

  return {
    name,
    status: candidate.status === "online" ? "online" : "offline",
  };
}

function normalizeStatusResponse(payload: unknown): StatusResponse {
  if (!payload || typeof payload !== "object") {
    return { servers: [] };
  }

  const candidate = payload as { servers?: unknown };
  const servers = Array.isArray(candidate.servers)
    ? candidate.servers
        .map(normalizeServer)
        .filter((server): server is Server => server !== null)
    : [];

  return { servers };
}

function getCacheHeaders() {
  return {
    "Cache-Control": `public, s-maxage=${STATUS_CACHE_SECONDS}, stale-while-revalidate=${STATUS_CACHE_SECONDS * 6}`,
  };
}

export async function GET() {
  try {
    const res = await fetch(`${getApiBaseUrl()}/api/status`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(STATUS_TIMEOUT_MS),
      next: { revalidate: STATUS_CACHE_SECONDS },
    });

    const payload: unknown = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch server status" },
        {
          status: res.status,
          headers: { "Cache-Control": "no-store" },
        },
      );
    }

    return NextResponse.json(normalizeStatusResponse(payload), {
      headers: getCacheHeaders(),
    });
  } catch (error) {
    const status =
      error instanceof Error &&
      (error.name === "AbortError" || error.name === "TimeoutError")
        ? 504
        : 502;

    return NextResponse.json(
      { error: "Failed to fetch server status" },
      {
        status,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
