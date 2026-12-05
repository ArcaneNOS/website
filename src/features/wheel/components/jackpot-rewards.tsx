"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import type { WheelPrize } from "@/features/wheel/types";
import {
  imgJackpotCardBg,
  imgWheelSectionTitleIcon,
} from "@/lib/assets";
import { getPrizeIcon, getPrizeName } from "@/features/wheel/wheel-utils";

interface JackpotRewardsProps {
  prizes: WheelPrize[];
}

export function JackpotRewards({ prizes }: JackpotRewardsProps) {
  const t = useTranslations("wheel");
  const displayPrizes = prizes.map((prize, index) => ({
    prize,
    displayIndex: index,
  }));

  return (
    <div className="flex w-full max-w-[513px] flex-col items-center gap-9 min-[1800px]:items-end">
      <div className="w-full max-w-[min(360px,100%)] px-2 text-center min-[1800px]:text-left">
        <div className="flex items-center gap-[11px]">
          <Image
            src={imgWheelSectionTitleIcon}
            alt=""
            width={14}
            height={14}
            unoptimized
            className="size-[14px] shrink-0"
          />
          <h3 className="whitespace-nowrap text-[24px] font-semibold leading-normal text-white">
            {t("jackpotReward")}
          </h3>
        </div>
        <p className="mt-[-1px] text-[14px] font-semibold leading-normal text-[#a4b4cb] min-[1800px]:ml-[25px]">
          {t("jackpotRewardDesc")}
        </p>
      </div>

      <div className="flex h-[701px] w-full items-center justify-center rounded-[12px] border border-[#3a73bf] bg-[#0a1535] px-[22px] py-[30px]">
        <div className="grid h-[641px] w-full grid-cols-1 justify-items-center gap-x-[22px] gap-y-[22px] overflow-y-scroll pr-[18px] [scrollbar-color:#aebbd1_#07142d] [scrollbar-gutter:stable] [scrollbar-width:thin] min-[520px]:grid-cols-2 [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#aebbd1] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#07142d]">
          {displayPrizes.map(({ prize, displayIndex }) => {
            const icon = getPrizeIcon(prize);

            return (
              <div
                key={`${prize.id}-${displayIndex}`}
                className="relative flex h-[143px] w-full max-w-[203px] flex-col items-center overflow-hidden rounded-[12px] border border-[rgba(107,188,243,0.7)] px-[50px] py-[17px]"
              >
                <Image src={imgJackpotCardBg} alt="" fill unoptimized className="object-cover" />
                <div className="relative z-10 flex h-[68px] items-center">
                  {icon ? (
                    <Image
                      src={icon}
                      alt=""
                      width={45}
                      height={45}
                      unoptimized
                      className="max-h-[48px] w-[48px] object-contain"
                    />
                  ) : (
                    <span className="h-[48px] w-[48px]" aria-hidden="true" />
                  )}
                </div>
                <p className="relative z-10 mt-auto w-[150px] truncate text-center text-[16px] font-semibold leading-normal text-white">
                  {getPrizeName(prize)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
