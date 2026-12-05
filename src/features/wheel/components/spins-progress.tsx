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
  const completedSpins = Math.max(0, Math.min(pityCount, pityThreshold));
  const progress = pityThreshold > 0 ? (completedSpins / pityThreshold) * 100 : 0;
  const spinsLeft = Math.max(pityThreshold - pityCount, 0);
  const label = t("spinsLeftText", { count: spinsLeft });
  const suffix = label.replace(String(spinsLeft), "").trim();

  return (
    <div className="relative h-[131px] w-full max-w-[348px] shrink-0 overflow-hidden">
      <div className="absolute inset-[1px]">
        <Image src={imgSpinsLeftBg} alt="" fill unoptimized className="object-fill" />
      </div>

      <div className="absolute left-[22px] right-[22px] top-[29px] flex flex-col items-center gap-[18px]">
        <p className="w-full break-words text-center text-[14px] font-normal leading-snug text-[#3a73bf]">
          <span className="text-white">{spinsLeft}</span> {suffix}
        </p>

        <div className="flex h-[33px] w-full flex-col gap-[5px]">
          <div
            className="relative h-[12px] w-full overflow-hidden rounded-full bg-[#070d20]"
            aria-label={label}
            aria-valuemax={pityThreshold}
            aria-valuemin={0}
            aria-valuenow={completedSpins}
            role="progressbar"
          >
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#3a73bf] transition-[width] duration-500"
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
