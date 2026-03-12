"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { imgHowItWorksBg, imgHowItWorksCheck } from "@/lib/assets";

interface HowItWorksProps {
  pityThreshold: number;
}

export function HowItWorks({ pityThreshold }: HowItWorksProps) {
  const t = useTranslations("wheel");

  return (
    <div
      className="w-full bg-cover bg-center bg-no-repeat py-6 sm:py-8 px-8 sm:px-[12%]"
      style={{ backgroundImage: `url(${imgHowItWorksBg})` }}
    >
      <div className="flex flex-col items-center text-center gap-1">
        <h3 className="text-white font-semibold text-[20px] sm:text-[24px]">
          {t("howItWorks")}
        </h3>
        <p className="text-[#a4b4cb] font-semibold text-[13px] sm:text-[14px]">
          {t("howItWorksSubtitle")}
        </p>
        <p className="text-white font-normal text-[13px] sm:text-[14px] leading-relaxed mt-2">
          {t("howItWorksBody")}
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 mt-5">
        <Image
          src={imgHowItWorksCheck}
          alt=""
          width={19}
          height={16}
          className="shrink-0"
          unoptimized
        />
        <span className="text-[#9cc7ff] font-normal text-[13px] sm:text-[14px]">
          {t("jackpotGuaranteed", { count: pityThreshold })}
        </span>
      </div>
    </div>
  );
}
