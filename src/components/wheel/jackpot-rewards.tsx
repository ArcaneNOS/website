"use client";

import Image from "next/image";
import type { WheelPrize } from "@/types/api";
import {
  imgJackpotCardBg,
  imgJackpotIcons,
  imgWheelSectionTitleIcon,
} from "@/lib/assets";
import { getPrizeName } from "@/lib/wheel-utils";

interface JackpotRewardsProps {
  prizes: WheelPrize[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function JackpotRewards({ prizes, selectedId, onSelect }: JackpotRewardsProps) {
  const displayPrizes = prizes.map((prize, index) => ({
    prize,
    displayIndex: index,
  }));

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

      <div className="flex h-[701px] w-full items-center justify-center rounded-[12px] border border-[#3a73bf] bg-[#0a1535] px-[22px] py-[30px]">
        <div className="grid h-[641px] w-full grid-cols-1 justify-items-center gap-x-[22px] gap-y-[22px] overflow-y-scroll pr-[18px] [scrollbar-color:#aebbd1_#07142d] [scrollbar-gutter:stable] [scrollbar-width:thin] min-[520px]:grid-cols-2 [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#aebbd1] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#07142d]">
          {displayPrizes.map(({ prize, displayIndex }) => (
            <button
              key={`${prize.id}-${displayIndex}`}
              onClick={() => onSelect(prize.id)}
              className={`relative flex h-[143px] w-full max-w-[203px] cursor-pointer flex-col items-center overflow-hidden rounded-[12px] border px-[50px] py-[17px] transition-[border-color,filter] hover:brightness-110 ${
                selectedId === prize.id
                  ? "border-[#fecc08]"
                  : "border-[rgba(107,188,243,0.7)]"
              }`}
            >
              <Image src={imgJackpotCardBg} alt="" fill unoptimized className="object-cover" />
              <div className="relative z-10 flex h-[68px] items-center">
                <Image
                  src={prize.icon || imgJackpotIcons[displayIndex % imgJackpotIcons.length]}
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
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
