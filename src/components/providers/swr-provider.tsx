"use client";

import { SWRConfig } from "swr";

export function SWRProvider({ children }: { children: React.ReactNode }) {
  return (
    <SWRConfig
      value={{
        revalidateOnFocus: false,
        revalidateOnReconnect: true,
        dedupingInterval: 5000,
        errorRetryCount: 2,
        shouldRetryOnError: (error) => {
          if (error?.status >= 400 && error?.status < 500) return false;
          return true;
        },
        keepPreviousData: true,
      }}
    >
      {children}
    </SWRConfig>
  );
}
