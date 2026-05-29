"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { WheelPrize } from "@/types/api";
import {
  imgWheelArrowLeft,
  imgRewardsSelectorBg,
  imgRewardCardStroke,
  imgRewardIcons,
} from "@/lib/assets";
import { getPrizeName } from "@/lib/wheel-utils";

interface RewardsCarouselProps {
  jackpotPrizes: WheelPrize[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

const REWARD_CARD_COUNT = 4;

export function RewardsCarousel({ jackpotPrizes, selectedId, onSelect }: RewardsCarouselProps) {
  const [offset, setOffset] = useState(0);
  const visibleCount = 4;
  const visiblePrizes = useMemo(() => {
    if (jackpotPrizes.length === 0) return [];

    return Array.from(
      { length: Math.max(REWARD_CARD_COUNT, jackpotPrizes.length) },
      (_, index) => ({
        prize: jackpotPrizes[index % jackpotPrizes.length],
        displayIndex: index,
      }),
    ).slice(0, 12);
  }, [jackpotPrizes]);
  const maxOffset = Math.max(0, visiblePrizes.length - visibleCount);
  const safeOffset = Math.min(offset, maxOffset);

  return (
    <div className="relative h-[154px] w-full max-w-[525px]">
      <div className="absolute inset-x-[5.2%] inset-y-0">
        <Image src={imgRewardsSelectorBg} alt="" fill unoptimized className="object-fill" />
      </div>

      <div className="absolute bottom-[20%] left-[55px] top-[19.5%] w-[calc(100%-109px)] overflow-hidden">
        <div
          className="flex gap-4 transition-transform duration-300"
          style={{ transform: `translateX(-${safeOffset * 108}px)` }}
        >
          {visiblePrizes.map(({ prize, displayIndex }) => (
            <button
              key={`${prize.id}-${displayIndex}`}
              onClick={() => onSelect(prize.id)}
              className={`relative flex h-[93px] w-[92px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border-0 p-[2px] transition-[filter,background-color] hover:brightness-105 ${
                selectedId === prize.id ? "bg-[#9cc7ff]" : "bg-[#e7ebf6]"
              }`}
            >
              <div className="absolute inset-[2px]">
                <Image src={imgRewardCardStroke} alt="" fill unoptimized className="object-fill" />
              </div>
              <div className="relative z-10 flex h-[60px] w-[77px] flex-col items-center justify-start">
                <Image
                  src={imgRewardIcons[displayIndex % imgRewardIcons.length]}
                  alt=""
                  width={38}
                  height={37}
                  unoptimized
                  className="h-[37px] w-[38px] object-contain"
                />
                <span className="mt-[6px] w-full truncate text-center text-[12px] font-semibold leading-normal text-[#06142e]">
                  {getPrizeName(prize)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => setOffset((current) => Math.max(0, current - 1))}
        disabled={safeOffset === 0}
        className="absolute left-0 top-1/2 z-10 h-[33px] w-[38px] -translate-y-1/2 cursor-pointer transition-[filter,opacity] hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Previous rewards"
      >
        <Image src={imgWheelArrowLeft} alt="" width={38} height={33} unoptimized />
      </button>

      <button
        onClick={() => setOffset((current) => Math.min(maxOffset, current + 1))}
        disabled={safeOffset >= maxOffset}
        className="absolute right-0 top-1/2 z-10 h-[33px] w-[38px] -translate-y-1/2 rotate-180 cursor-pointer transition-[filter,opacity] hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Next rewards"
      >
        <Image src={imgWheelArrowLeft} alt="" width={38} height={33} unoptimized />
      </button>
    </div>
  );
}
