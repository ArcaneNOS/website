import { useCallback } from "react";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import type { SpinResponse, WheelConfigResponse } from "@/types/api";
import { fetchWheelConfig, spinWheel } from "@/services/wheel.service";

export function useWheelConfig() {
  const { data, error, isLoading, mutate } = useSWR(
    ["wheel", "config"],
    fetchWheelConfig,
  );

  const updateConfig = useCallback(
    (result: SpinResponse) => {
      mutate(
        (prev: WheelConfigResponse | undefined) =>
          prev
            ? {
                ...prev,
                userSpinsRemaining: result.spinsRemaining,
                pityCount: result.pityCount,
                freeSpinAvailable: false,
              }
            : prev,
        { revalidate: false },
      );
    },
    [mutate],
  );

  return { config: data ?? null, isLoading, error, updateConfig };
}

export function useSpinWheel() {
  return useSWRMutation(
    ["wheel", "spin"],
    (
      _key: string[],
      {
        arg,
      }: {
        arg: {
          characterId: number;
          jackpotId: number;
          useFreeSpin: boolean;
        };
      },
    ) => spinWheel(arg.characterId, arg.jackpotId, arg.useFreeSpin),
  );
}
