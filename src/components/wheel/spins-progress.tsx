"use client";

import { useTranslations } from "next-intl";

interface SpinsProgressProps {
  pityCount: number;
  pityThreshold: number;
}

export function SpinsProgress({ pityCount, pityThreshold }: SpinsProgressProps) {
  const t = useTranslations("wheel");
  const progress = pityThreshold > 0 ? Math.min((pityCount / pityThreshold) * 100, 100) : 0;
  const spinsLeft = Math.max(pityThreshold - pityCount, 0);

  return (
    <div className="w-full max-w-[400px] mt-6">
      <div className="rounded-xl bg-[#0a1e3d]/80 border border-[#1a3a6a] px-5 py-4">
        <p className="text-white font-semibold text-[14px] text-center mb-3">
          {t("spinsLeftText", { count: spinsLeft })}
        </p>
        <div className="relative h-3 rounded-full bg-[#0a1535] overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#3a7acf] to-[#6bbcf3] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-[#a4b4cb] text-[12px]">0</span>
          <span className="text-[#a4b4cb] text-[12px]">{pityThreshold}</span>
        </div>
      </div>
    </div>
  );
}
