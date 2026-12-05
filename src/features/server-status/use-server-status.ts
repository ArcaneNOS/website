import useSWR from "swr";
import { getServerStatus } from "@/features/server-status/status-api";

const STATUS_REFRESH_INTERVAL_MS = 15_000;

export function useServerStatus() {
  const { data, error, isLoading, isValidating } = useSWR(
    ["server", "status"],
    getServerStatus,
    {
      refreshInterval: STATUS_REFRESH_INTERVAL_MS,
    },
  );

  return {
    servers: data?.servers ?? [],
    error,
    isLoading,
    isRefreshing: isValidating && !!data,
  };
}
