"use client";

import { useTranslations } from "next-intl";
import { Check } from "lucide-react";

interface HowItWorksProps {
  pityThreshold: number;
}

export function HowItWorks({ pityThreshold }: HowItWorksProps) {
  const t = useTranslations("wheel");

  return (
    <div className="w-full rounded-2xl bg-[#0a1e3d]/80 border border-[#1a3a6a] px-6 py-6 sm:px-8 sm:py-8">
      <h3 className="text-white font-semibold text-[20px] sm:text-[24px] mb-1">
        {t("howItWorks")}
      </h3>
      <p className="text-[#a4b4cb] text-[13px] sm:text-[14px] mb-4">
        {t("howItWorksSubtitle")}
      </p>
      <p className="text-[#8a9ab8] text-[13px] sm:text-[14px] leading-relaxed mb-4">
        {t("howItWorksBody")}
      </p>
      <div className="flex items-start gap-2">
        <div className="shrink-0 w-5 h-5 rounded-full bg-[#4ade80] flex items-center justify-center mt-0.5">
          <Check size={12} className="text-[#0a1e3d]" />
        </div>
        <span className="text-white font-semibold text-[13px] sm:text-[14px]">
          {t("jackpotGuaranteed", { count: pityThreshold })}
        </span>
      </div>
    </div>
  );
}
