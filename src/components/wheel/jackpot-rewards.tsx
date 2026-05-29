"use client";

import Image from "next/image";
import type { WheelPrize } from "@/types/api";
import {
  imgJackpotCardBg,
  imgJackpotIcons,
  imgJackpotScroll,
  imgWheelSectionTitleIcon,
} from "@/lib/assets";
import { getPrizeName } from "@/lib/wheel-utils";

interface JackpotRewardsProps {
  prizes: WheelPrize[];
}

const JACKPOT_CARD_COUNT = 8;

export function JackpotRewards({ prizes }: JackpotRewardsProps) {
  const displayPrizes = prizes.length > 0
    ? Array.from({ length: Math.max(JACKPOT_CARD_COUNT, prizes.length) }, (_, index) => ({
        prize: prizes[index % prizes.length],
        displayIndex: index,
      }))
    : [];

  return (
    <div className="flex w-full max-w-[513px] flex-col items-end gap-9">
      <div className="w-[226px]">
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
            Jackpot Reward
          </h3>
        </div>
        <p className="ml-[25px] mt-[-1px] whitespace-nowrap text-[14px] font-semibold leading-normal text-[#a4b4cb]">
          Use tokens to claim rewards
        </p>
      </div>

      <div className="flex h-[701px] w-full items-center justify-center gap-2 rounded-[12px] border border-[#3a73bf] bg-[#0a1535] px-[22px] py-[30px]">
        <div className="grid h-[641px] w-[446px] grid-cols-2 gap-x-[22px] gap-y-[22px] overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {displayPrizes.map(({ prize, displayIndex }) => (
            <div
              key={`${prize.id}-${displayIndex}`}
              className="relative flex h-[143px] w-[203px] flex-col items-center overflow-hidden rounded-[12px] border border-[rgba(107,188,243,0.7)] px-[50px] py-[17px]"
            >
              <Image src={imgJackpotCardBg} alt="" fill unoptimized className="object-cover" />
              <div className="relative z-10 flex h-[68px] items-center">
                <Image
                  src={imgJackpotIcons[displayIndex % imgJackpotIcons.length]}
                  alt=""
                  width={45}
                  height={45}
                  unoptimized
                  className="max-h-[48px] w-[48px] object-contain"
                />
              </div>
              <p className="relative z-10 mt-auto w-[150px] truncate text-center text-[16px] font-semibold leading-normal text-white">
                {getPrizeName(prize)}
              </p>
            </div>
          ))}
        </div>
        <div className="relative h-[641px] w-[6px] shrink-0">
          <Image src={imgJackpotScroll} alt="" fill unoptimized className="object-fill" />
        </div>
      </div>
    </div>
  );
}
