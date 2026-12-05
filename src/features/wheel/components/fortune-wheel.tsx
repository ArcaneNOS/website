"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { WheelSlice } from "@/features/wheel/types";
import {
  imgWheelBgRing,
  imgWheelStrokeCircle,
  imgWheelPointer,
  imgWheelButtonGlow,
  imgWheelStartButton,
} from "@/lib/assets";
import { getPrizeIcon, getPrizeName } from "@/features/wheel/wheel-utils";

const WHEEL_SEGMENTS = 16;
const JACKPOT_SLICE_INDEX = 0;
const WHEEL_SEGMENT_ANGLE = 360 / WHEEL_SEGMENTS;
const WHEEL_SEGMENT_OFFSET = -WHEEL_SEGMENT_ANGLE / 2;
const WHEEL_VIEWBOX_SIZE = 462;
const WHEEL_CENTER = WHEEL_VIEWBOX_SIZE / 2;
const WHEEL_RADIUS = WHEEL_CENTER;
const WHEEL_LINE_INNER_RADIUS = 62;
const WHEEL_LINE_OUTER_RADIUS = WHEEL_RADIUS - 1;
const JACKPOT_POINTER_LEFT_PERCENT = 40.26;
const JACKPOT_POINTER_TOP_PERCENT = -1.41;
const JACKPOT_POINTER_WIDTH_PERCENT = 19.91;
const JACKPOT_POINTER_HEIGHT_PERCENT = 29.93;
const JACKPOT_ICON_TOP_PERCENT = 43;
const JACKPOT_ICON_SIZE_PERCENT = 34;
const JACKPOT_ICON_CENTER_X_PERCENT = JACKPOT_POINTER_LEFT_PERCENT + JACKPOT_POINTER_WIDTH_PERCENT / 2;
const JACKPOT_ICON_CENTER_Y_PERCENT =
  JACKPOT_POINTER_TOP_PERCENT + (JACKPOT_POINTER_HEIGHT_PERCENT * JACKPOT_ICON_TOP_PERCENT) / 100;
const REWARD_ICON_RADIUS_PERCENT = Math.hypot(
  JACKPOT_ICON_CENTER_X_PERCENT - 50,
  JACKPOT_ICON_CENTER_Y_PERCENT - 50,
);
const REWARD_ICON_SIZE_PERCENT = (JACKPOT_POINTER_WIDTH_PERCENT * JACKPOT_ICON_SIZE_PERCENT) / 100;

function pointOnCircle(angle: number, radius: number) {
  const radians = ((angle - 90) * Math.PI) / 180;

  return {
    x: WHEEL_CENTER + radius * Math.cos(radians),
    y: WHEEL_CENTER + radius * Math.sin(radians),
  };
}

function getRewardIconPosition(index: number) {
  const angle = index * WHEEL_SEGMENT_ANGLE;
  const radians = ((angle - 90) * Math.PI) / 180;

  return {
    x: 50 + REWARD_ICON_RADIUS_PERCENT * Math.cos(radians),
    y: 50 + REWARD_ICON_RADIUS_PERCENT * Math.sin(radians),
  };
}

function sectorPath(index: number) {
  const start = WHEEL_SEGMENT_OFFSET + index * WHEEL_SEGMENT_ANGLE;
  const end = start + WHEEL_SEGMENT_ANGLE;
  const startPoint = pointOnCircle(start, WHEEL_RADIUS);
  const endPoint = pointOnCircle(end, WHEEL_RADIUS);

  return [
    `M ${WHEEL_CENTER} ${WHEEL_CENTER}`,
    `L ${startPoint.x} ${startPoint.y}`,
    `A ${WHEEL_RADIUS} ${WHEEL_RADIUS} 0 0 1 ${endPoint.x} ${endPoint.y}`,
    "Z",
  ].join(" ");
}

const wheelSectors = Array.from({ length: WHEEL_SEGMENTS }, (_, index) => ({
  d: sectorPath(index),
  fill: index % 2 === 0 ? "#101b3f" : "#0a1432",
}));

const wheelLines = Array.from({ length: WHEEL_SEGMENTS }, (_, index) => {
  const angle = WHEEL_SEGMENT_OFFSET + index * WHEEL_SEGMENT_ANGLE;
  const from = pointOnCircle(angle, WHEEL_LINE_INNER_RADIUS);
  const to = pointOnCircle(angle, WHEEL_LINE_OUTER_RADIUS);

  return { from, to };
});

interface FortuneWheelProps {
  slices: WheelSlice[];
  spinning: boolean;
  onSpin: () => void;
  resultIndex?: number | null;
  disabled?: boolean;
}

export function FortuneWheel({
  slices,
  spinning,
  onSpin,
  resultIndex,
  disabled,
}: FortuneWheelProps) {
  const t = useTranslations("wheel");
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef<HTMLDivElement>(null);
  const prevResultRef = useRef<number | null | undefined>(undefined);
  const jackpotSlice = slices.find((slice) => slice.isJackpot || slice.index === JACKPOT_SLICE_INDEX);
  const jackpotIcon = getPrizeIcon(jackpotSlice?.prize);
  const itemSlices = slices.filter((slice) => !slice.isJackpot && slice.index !== JACKPOT_SLICE_INDEX);

  const segmentAngle = WHEEL_SEGMENT_ANGLE;

  useEffect(() => {
    if (resultIndex == null) {
      prevResultRef.current = null;
      return;
    }

    if (!spinning || resultIndex === prevResultRef.current) return;

    const visualResultIndex = resultIndex % WHEEL_SEGMENTS;
    const segmentCenter = visualResultIndex * segmentAngle;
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

      <div className="absolute inset-0 overflow-hidden rounded-full">
        <div
          ref={wheelRef}
          className="absolute -inset-[5px] rounded-full shadow-[inset_0_0_34px_rgba(0,0,0,0.24)] will-change-transform"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? "transform 5s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
              : "none",
          }}
        >
          <svg
            aria-hidden="true"
            className="size-full"
            viewBox={`0 0 ${WHEEL_VIEWBOX_SIZE} ${WHEEL_VIEWBOX_SIZE}`}
          >
            <circle cx={WHEEL_CENTER} cy={WHEEL_CENTER} r={WHEEL_RADIUS} fill="#0e1838" />
            {wheelSectors.map((sector, index) => (
              <path key={index} d={sector.d} fill={sector.fill} />
            ))}
            <circle
              cx={WHEEL_CENTER}
              cy={WHEEL_CENTER}
              fill="none"
              r={WHEEL_RADIUS - 2}
              stroke="rgba(44,96,168,0.26)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            {wheelLines.map((line, index) => (
              <line
                key={index}
                stroke="#3a73bf"
                strokeLinecap="butt"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                x1={line.from.x}
                x2={line.to.x}
                y1={line.from.y}
                y2={line.to.y}
              />
            ))}
          </svg>

          <div className="pointer-events-none absolute inset-0">
            {itemSlices.map((slice) => {
              const icon = getPrizeIcon(slice.prize);
              if (!icon) return null;

              const position = getRewardIconPosition(slice.index);

              return (
                <Image
                  key={`${slice.index}-${slice.prize.id}`}
                  src={icon}
                  alt={getPrizeName(slice.prize)}
                  width={42}
                  height={42}
                  unoptimized
                  className="absolute object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
                  style={{
                    left: `${position.x}%`,
                    top: `${position.y}%`,
                    width: `${REWARD_ICON_SIZE_PERCENT}%`,
                    height: `${REWARD_ICON_SIZE_PERCENT}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                />
              );
            })}
          </div>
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

      <div
        className="pointer-events-none absolute z-30"
        style={{
          left: `${JACKPOT_POINTER_LEFT_PERCENT}%`,
          top: `${JACKPOT_POINTER_TOP_PERCENT}%`,
          width: `${JACKPOT_POINTER_WIDTH_PERCENT}%`,
          height: `${JACKPOT_POINTER_HEIGHT_PERCENT}%`,
        }}
      >
        <Image src={imgWheelPointer} alt="" fill unoptimized priority className="object-fill" />
        {jackpotSlice && jackpotIcon && (
          <Image
            src={jackpotIcon}
            alt={getPrizeName(jackpotSlice.prize)}
            width={42}
            height={42}
            unoptimized
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
            style={{
              top: `${JACKPOT_ICON_TOP_PERCENT}%`,
              width: `${JACKPOT_ICON_SIZE_PERCENT}%`,
              height: `${JACKPOT_ICON_SIZE_PERCENT}%`,
            }}
          />
        )}
      </div>

      <button
        onClick={onSpin}
        disabled={disabled || spinning}
        className="group absolute left-1/2 top-1/2 z-20 flex size-[34.63%] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full disabled:cursor-not-allowed"
      >
        <Image
          src={imgWheelButtonGlow}
          alt=""
          fill
          unoptimized
          className="pointer-events-none scale-[1.28] object-contain"
        />
        <Image
          src={imgWheelStartButton}
          alt=""
          fill
          unoptimized
          className="pointer-events-none scale-[1.26] object-contain transition-[filter] group-hover:brightness-110 group-disabled:brightness-100"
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
