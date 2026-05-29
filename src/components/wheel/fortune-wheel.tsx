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
} from "@/lib/assets";

interface FortuneWheelProps {
  prizes: WheelPrize[];
  spinning: boolean;
  onSpin: () => void;
  resultIndex?: number | null;
  disabled?: boolean;
}

export function FortuneWheel({ prizes, spinning, onSpin, resultIndex, disabled }: FortuneWheelProps) {
  const t = useTranslations("wheel");
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef<HTMLDivElement>(null);
  const prevResultRef = useRef<number | null | undefined>(undefined);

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

  useEffect(() => {
    if (!spinning || resultIndex != null) return;

    requestAnimationFrame(() => {
      setRotation((currentRotation) => currentRotation + 360);
    });
  }, [spinning, resultIndex]);

  return (
    <div className="relative h-[min(462px,calc(100vw-32px))] w-[min(462px,calc(100vw-32px))] shrink-0">
      <div
        ref={wheelRef}
        className="absolute inset-0"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: spinning
            ? "transform 5s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
            : "none",
        }}
      >
        <Image src={imgWheelBgRing} alt="" fill unoptimized priority className="object-contain" />
        <Image src={imgWheelStrokeCircle} alt="" fill unoptimized priority className="object-contain" />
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

      <Image
        src={imgWheelPointer}
        alt=""
        width={92}
        height={138}
        unoptimized
        priority
        className="pointer-events-none absolute left-[40.26%] top-[-1.41%] z-10 h-[29.93%] w-[19.91%]"
      />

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
