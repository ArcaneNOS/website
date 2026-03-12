"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useTranslations } from "next-intl";
import type { WheelPrize } from "@/types/api";
import { getPrizeName } from "@/lib/wheel-utils";

// Segment colors alternating
const SEGMENT_COLORS = [
  "#1a3a7a", "#0e2a5a", "#1a3a7a", "#0e2a5a",
  "#1a3a7a", "#0e2a5a", "#1a3a7a", "#0e2a5a",
];

const JACKPOT_COLOR = "#6b21a8";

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
  const [isAnimating, setIsAnimating] = useState(false);
  const wheelRef = useRef<HTMLDivElement>(null);
  const prevResultRef = useRef<number | null | undefined>(undefined);

  const segmentCount = prizes.length || 8;
  const segmentAngle = 360 / segmentCount;

  // When resultIndex changes and we're spinning, animate to result
  useEffect(() => {
    if (resultIndex != null && resultIndex !== prevResultRef.current && spinning) {
      // Calculate target: the pointer is at the top (0°/360°)
      // Segment i center is at (i * segmentAngle + segmentAngle/2)
      // We want that segment at the top, so rotate = 360 - center + extra full turns
      const segmentCenter = resultIndex * segmentAngle + segmentAngle / 2;
      const extraTurns = 5 + Math.floor(Math.random() * 3); // 5-7 full turns
      const targetRotation = rotation + extraTurns * 360 + (360 - segmentCenter) - (rotation % 360);
      prevResultRef.current = resultIndex;
      requestAnimationFrame(() => {
        setRotation(targetRotation);
        setIsAnimating(true);
      });
    }
  }, [resultIndex, spinning, segmentAngle, rotation]);

  const handleTransitionEnd = useCallback(() => {
    setIsAnimating(false);
  }, []);

  const canvasSize = 340;
  const center = canvasSize / 2;
  const radius = canvasSize / 2 - 10;

  return (
    <div className="relative flex flex-col items-center">
      {/* Rays background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[420px] h-[420px] rounded-full opacity-30 animate-spin"
          style={{
            background: "conic-gradient(from 0deg, transparent 0deg, rgba(100,180,255,0.3) 10deg, transparent 20deg, transparent 30deg, rgba(100,180,255,0.3) 40deg, transparent 50deg, transparent 60deg, rgba(100,180,255,0.3) 70deg, transparent 80deg, transparent 90deg, rgba(100,180,255,0.3) 100deg, transparent 110deg, transparent 120deg)",
            animationDuration: "20s",
            animationPlayState: spinning || isAnimating ? "running" : "paused",
          }}
        />
      </div>

      {/* Wheel container */}
      <div className="relative w-[340px] h-[340px] sm:w-[400px] sm:h-[400px]">
        {/* Outer glow ring */}
        <div className="absolute -inset-3 rounded-full bg-gradient-to-b from-[#1a5aaa] to-[#0a2a5a] opacity-60 blur-md" />

        {/* Outer ring */}
        <div className="absolute -inset-2 rounded-full border-4 border-[#3a7acf]/50" />

        {/* Spinning wheel */}
        <div
          ref={wheelRef}
          className="absolute inset-0 rounded-full overflow-hidden"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isAnimating
              ? "transform 5s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
              : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          <svg viewBox={`0 0 ${canvasSize} ${canvasSize}`} className="w-full h-full">
            {prizes.map((prize, i) => {
              const startAngle = i * segmentAngle - 90;
              const endAngle = startAngle + segmentAngle;
              const startRad = (startAngle * Math.PI) / 180;
              const endRad = (endAngle * Math.PI) / 180;
              const x1 = center + radius * Math.cos(startRad);
              const y1 = center + radius * Math.sin(startRad);
              const x2 = center + radius * Math.cos(endRad);
              const y2 = center + radius * Math.sin(endRad);
              const largeArc = segmentAngle > 180 ? 1 : 0;

              const midAngle = ((startAngle + endAngle) / 2 * Math.PI) / 180;
              const textRadius = radius * 0.65;
              const tx = center + textRadius * Math.cos(midAngle);
              const ty = center + textRadius * Math.sin(midAngle);
              const textRotation = (startAngle + endAngle) / 2 + 90;

              const color = prize.prizeType === "Jackpot"
                ? JACKPOT_COLOR
                : SEGMENT_COLORS[i % SEGMENT_COLORS.length];

              return (
                <g key={prize.id}>
                  <path
                    d={`M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                    fill={color}
                    stroke="#1a3a6a"
                    strokeWidth="1"
                  />
                  <text
                    x={tx}
                    y={ty}
                    fill="white"
                    fontSize="11"
                    fontWeight="bold"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${textRotation}, ${tx}, ${ty})`}
                  >
                    {getPrizeName(prize)}
                  </text>
                </g>
              );
            })}
            {/* Center circle bg */}
            <circle cx={center} cy={center} r={45} fill="#0a1e3d" stroke="#2a5a9a" strokeWidth="3" />
          </svg>
        </div>

        {/* Pointer at top */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
          <div className="w-0 h-0 border-l-[14px] border-r-[14px] border-t-[24px] border-l-transparent border-r-transparent border-t-[#fecc08] drop-shadow-lg" />
        </div>

        {/* START button in center */}
        <button
          onClick={onSpin}
          disabled={disabled || spinning || isAnimating}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[80px] h-[80px] sm:w-[90px] sm:h-[90px] rounded-full bg-gradient-to-b from-[#fecc08] to-[#c49a06] border-2 border-[#fecc08]/50 flex items-center justify-center cursor-pointer hover:from-[#ffd633] hover:to-[#d4a906] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(254,204,8,0.4)]"
        >
          <span className="font-extrabold text-[#1a0a00] text-[16px] sm:text-[18px]">
            {t("start")}
          </span>
        </button>
      </div>
    </div>
  );
}
