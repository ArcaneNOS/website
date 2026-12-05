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
    <div className="relative h-auto min-h-[214px] w-full max-w-[1454px] overflow-hidden px-6 py-8 sm:px-[8%] min-[1800px]:h-[214px] min-[1800px]:py-0">
      <Image src={imgHowItWorksBg} alt="" fill unoptimized className="object-fill" />

      <div className="relative z-10 mx-auto flex max-w-[1094px] flex-col items-center gap-[22px] text-center min-[1800px]:mt-5">
        <div className="flex flex-col items-center">
          <h3 className="text-[24px] font-semibold leading-normal text-white">
            {t("howItWorks")}
          </h3>
          <p className="mt-[6px] text-[14px] font-semibold leading-normal text-[#a4b4cb]">
            {t("howItWorksSubtitle")}
          </p>
          <p className="mt-3 text-[14px] font-normal leading-normal text-white">
            {t("howItWorksBody")}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2">
          <Image
            src={imgHowItWorksCheck}
            alt=""
            width={19}
            height={16}
            unoptimized
            className="shrink-0"
          />
          <span className="text-[14px] font-normal leading-normal text-[#9cc7ff]">
            {t("jackpotGuaranteed", { count: pityThreshold })}
          </span>
        </div>
      </div>
    </div>
  );
}
