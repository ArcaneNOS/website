"use client";

import { LoadingSpinner } from "@/components/ui/loading-spinner";

export function ProtectedRouteFallback() {
  return (
    <div className="flex-1 flex items-center justify-center px-4 pt-[100px] pb-12">
      <LoadingSpinner color="white" />
    </div>
  );
}
