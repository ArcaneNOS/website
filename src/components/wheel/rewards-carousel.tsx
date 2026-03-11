"use client";

import { useState } from "react";
import Image from "next/image";
import type { WheelPrize } from "@/types/api";
import { imgWheelArrowLeft } from "@/lib/assets";
import { getPrizeName } from "@/lib/wheel-utils";

interface RewardsCarouselProps {
  jackpotPrizes: WheelPrize[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function RewardsCarousel({ jackpotPrizes, selectedId, onSelect }: RewardsCarouselProps) {
  const [offset, setOffset] = useState(0);
  const visibleCount = 4;
  const maxOffset = Math.max(0, jackpotPrizes.length - visibleCount);

  return (
    <div className="relative w-full">
      {/* Background container */}
      <div className="relative rounded-lg bg-[#0b1a36] border border-[#152a50] py-5 px-[46px]">
        {/* Cards row */}
        <div className="overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-300 justify-center"
            style={jackpotPrizes.length > visibleCount ? { transform: `translateX(-${offset * (108 / visibleCount)}px)`, justifyContent: "flex-start" } : undefined}
          >
            {jackpotPrizes.map((prize) => (
              <button
                key={prize.id}
                onClick={() => onSelect(prize.id)}
                className={`shrink-0 w-[92px] h-[93px] rounded-[4px] flex flex-col items-center justify-center cursor-pointer transition-colors border border-[#c3d8e9] p-[2px] ${
                  selectedId === prize.id
                    ? "bg-[#9cc7ff]"
                    : "bg-[#e7ebf6] hover:bg-[#d8dff0]"
                }`}
              >
                {/* Icon */}
                <div className="w-[38px] h-[37px] flex items-center justify-center mb-1">
                  <span className="text-[22px]">🎁</span>
                </div>
                {/* Prize name */}
                <p className="font-semibold text-[12px] text-[#06142e] leading-tight text-center w-full px-0.5">
                  {getPrizeName(prize)}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Left Arrow */}
      <button
        onClick={() => setOffset(Math.max(0, offset - 1))}
        disabled={offset === 0}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[38px] h-[33px] cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed z-10 hover:brightness-125 transition-all"
      >
        <Image
          src={imgWheelArrowLeft}
          alt="Previous"
          width={38}
          height={33}
          unoptimized
        />
      </button>

      {/* Right Arrow (flipped) */}
      <button
        onClick={() => setOffset(Math.min(maxOffset, offset + 1))}
        disabled={offset >= maxOffset}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[38px] h-[33px] rotate-180 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed z-10 hover:brightness-125 transition-all"
      >
        <Image
          src={imgWheelArrowLeft}
          alt="Next"
          width={38}
          height={33}
          unoptimized
        />
      </button>
    </div>
  );
}
