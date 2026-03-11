"use client";

import { useTranslations } from "next-intl";
import type { WheelPrize } from "@/types/api";
import { getPrizeName } from "@/lib/wheel-utils";

interface JackpotRewardsProps {
  prizes: WheelPrize[];
}

export function JackpotRewards({ prizes }: JackpotRewardsProps) {
  const t = useTranslations("wheel");

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-[#fecc08] text-[20px]">&#9733;</span>
        <h3 className="text-white font-semibold text-[18px]">{t("jackpotReward")}</h3>
      </div>
      <p className="text-[#a4b4cb] text-[13px] mb-4">{t("jackpotRewardDesc")}</p>

      <div className="rounded-xl border border-[#1a3a6a] bg-[#0a1e3d]/60 p-3">
        <div className="grid grid-cols-2 gap-2 max-h-[320px] overflow-y-auto">
          {prizes.map((prize) => (
            <div
              key={prize.id}
              className="rounded-lg bg-[#0a1535] border border-[#1a3a6a] p-3 flex flex-col items-center gap-2"
            >
              <div className="w-10 h-10 rounded-lg bg-[#1a3a6a] flex items-center justify-center">
                <span className="text-[#fecc08] text-[18px]">&#9733;</span>
              </div>
              <span className="text-white text-[12px] font-semibold text-center leading-tight">
                {getPrizeName(prize)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
