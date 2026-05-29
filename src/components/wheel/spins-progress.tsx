"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { imgSpinsLeftBg } from "@/lib/assets";

interface SpinsProgressProps {
  pityCount: number;
  pityThreshold: number;
}

export function SpinsProgress({ pityCount, pityThreshold }: SpinsProgressProps) {
  const t = useTranslations("wheel");
  const progress = pityThreshold > 0 ? Math.min((pityCount / pityThreshold) * 100, 100) : 0;
  const spinsLeft = Math.max(pityThreshold - pityCount, 0);

  return (
    <div className="relative h-[131px] w-full max-w-[348px] overflow-hidden">
      <div className="absolute inset-[1px]">
        <Image src={imgSpinsLeftBg} alt="" fill unoptimized className="object-fill" />
      </div>

      <div className="absolute left-[22px] top-[29px] flex w-[304px] flex-col items-center gap-[22px]">
        <p className="w-full text-center text-[14px] font-normal leading-normal text-[#3a73bf]">
          <span className="text-white">{spinsLeft}</span>{" "}
          {t("spinsLeftText", { count: spinsLeft }).replace(String(spinsLeft), "").trim()}
        </p>

        <div className="flex h-[33px] w-full flex-col gap-[5px]">
          <div className="relative h-[12px] w-full overflow-hidden rounded-full bg-[#07142d]">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#5fa8fa] transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex w-full items-center justify-between text-center text-[12px] font-semibold leading-normal text-white/70">
            <span>0</span>
            <span>{pityThreshold}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
