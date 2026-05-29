"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { WheelPrize } from "@/types/api";
import {
  imgWheelBgRing,
  imgWheelStrokeCircle,
  imgWheelRays,
  imgWheelBlueCase,
  imgWheelPointer,
  imgWheelButtonGlow,
  imgWheelStartButton,
  imgJackpotIcons,
} from "@/lib/assets";
import { getPrizeName } from "@/lib/wheel-utils";

interface FortuneWheelProps {
  prizes: WheelPrize[];
  selectedJackpotPrize?: WheelPrize | null;
  spinning: boolean;
  onSpin: () => void;
  resultIndex?: number | null;
  disabled?: boolean;
}

export function FortuneWheel({
  prizes,
  selectedJackpotPrize,
  spinning,
  onSpin,
  resultIndex,
  disabled,
}: FortuneWheelProps) {
  const t = useTranslations("wheel");
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef<HTMLDivElement>(null);
  const prevResultRef = useRef<number | null | undefined>(undefined);
  const jackpotIcon = selectedJackpotPrize?.icon?.startsWith("/")
    ? selectedJackpotPrize.icon
    : imgJackpotIcons[0];

  const segmentCount = Math.max(prizes.length || 8, 8);
  const segmentAngle = 360 / segmentCount;

  useEffect(() => {
    if (resultIndex == null) {
      prevResultRef.current = null;
      return;
    }

    if (!spinning || resultIndex === prevResultRef.current) return;

    const segmentCenter = resultIndex * segmentAngle + segmentAngle / 2;
    prevResultRef.current = resultIndex;

    requestAnimationFrame(() => {
      setRotation((currentRotation) => {
        const extraTurns = 5 + Math.floor(Math.random() * 3);
        return (
          currentRotation +
          extraTurns * 360 +
          (360 - segmentCenter) -
          (currentRotation % 360)
        );
      });
    });
  }, [resultIndex, spinning, segmentAngle]);

  return (
    <div className="relative size-[clamp(300px,26vw,462px)] shrink-0">
      <Image src={imgWheelBgRing} alt="" fill unoptimized priority className="object-contain" />

      <div className="absolute inset-[3px] overflow-hidden rounded-full">
        <div
          ref={wheelRef}
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? "transform 5s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
              : "none",
          }}
        >
          <Image src={imgWheelRays} alt="" fill unoptimized priority className="object-contain" />
          <Image
            src={imgWheelBlueCase}
            alt=""
            width={471}
            height={430}
            unoptimized
            priority
            className="absolute left-[-1.13%] top-[7.7%] h-[93.27%] w-[101.8%]"
          />
        </div>
      </div>

      <Image
        src={imgWheelStrokeCircle}
        alt=""
        fill
        unoptimized
        priority
        className="pointer-events-none z-10 scale-[1.025] object-contain"
      />

      <div className="pointer-events-none absolute left-[40.26%] top-[-1.41%] z-30 h-[29.93%] w-[19.91%]">
        <Image src={imgWheelPointer} alt="" fill unoptimized priority className="object-fill" />
        {selectedJackpotPrize && (
          <Image
            src={jackpotIcon}
            alt={getPrizeName(selectedJackpotPrize)}
            width={42}
            height={42}
            unoptimized
            className="absolute left-1/2 top-[43%] size-[34%] -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
          />
        )}
      </div>

      <button
        onClick={onSpin}
        disabled={disabled || spinning}
        className="absolute left-1/2 top-1/2 z-20 flex size-[34.63%] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-[filter,opacity,transform] hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55"
      >
        <Image
          src={imgWheelButtonGlow}
          alt=""
          fill
          unoptimized
          className="scale-[1.28] object-contain"
        />
        <Image
          src={imgWheelStartButton}
          alt=""
          fill
          unoptimized
          className="scale-[1.26] object-contain"
        />
        <span
          className="relative z-10 text-[clamp(22px,6.9vw,32px)] font-bold leading-none text-white min-[1800px]:text-[32px]"
          style={{ textShadow: "0 3px 4px #250302" }}
        >
          {t("start")}
        </span>
      </button>
    </div>
  );
}
