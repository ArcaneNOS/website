"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { useTranslations } from "next-intl";
import { useAuth } from "@/components/providers/auth-provider";
import { CharacterSelector } from "@/components/wheel/character-selector";
import { FortuneWheel } from "@/components/wheel/fortune-wheel";
import { SpinsProgress } from "@/components/wheel/spins-progress";
import { RewardsCarousel } from "@/components/wheel/rewards-carousel";
import { JackpotRewards } from "@/components/wheel/jackpot-rewards";
import { HowItWorks } from "@/components/wheel/how-it-works";
import { WheelSectionTitle } from "@/components/wheel/wheel-section-title";
import { getPrizeName } from "@/lib/wheel-utils";
import type { WheelConfigResponse, SpinResponse } from "@/types/api";
import * as wheelService from "@/services/wheel.service";

export default function WheelPage() {
  const t = useTranslations("wheel");
  const { user } = useAuth();
  const router = useRouter();

  const [config, setConfig] = useState<WheelConfigResponse | null>(null);
  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(null);
  const [selectedJackpotId, setSelectedJackpotId] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [resultIndex, setResultIndex] = useState<number | null>(null);
  const [spinResult, setSpinResult] = useState<SpinResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const spinTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cleanup spin timer on unmount
  useEffect(() => {
    return () => {
      if (spinTimerRef.current) clearTimeout(spinTimerRef.current);
    };
  }, []);

  // Auth guard
  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  // Load config
  useEffect(() => {
    wheelService.getWheelConfig().then(setConfig).catch(() => {
      setError("Failed to load wheel configuration");
    });
  }, []);

  // Auto-select first character
  useEffect(() => {
    if (user?.characters?.length && !selectedCharacterId) {
      setSelectedCharacterId(user.characters[0].id);
    }
  }, [user, selectedCharacterId]);

  // Auto-select first jackpot
  useEffect(() => {
    if (config && !selectedJackpotId) {
      const jackpots = config.prizes.filter((p) => p.prizeType === "Jackpot");
      if (jackpots.length > 0) {
        setSelectedJackpotId(jackpots[0].id);
      }
    }
  }, [config, selectedJackpotId]);

  const handleSpin = useCallback(async () => {
    if (!config || !selectedCharacterId || !selectedJackpotId) {
      if (!selectedCharacterId) setError(t("noCharacterSelected"));
      else if (!selectedJackpotId) setError(t("noJackpotSelected"));
      return;
    }

    setError(null);
    setSpinning(true);
    setResultIndex(null);
    setSpinResult(null);

    try {
      const useFreeSpin = config.freeSpinAvailable;
      const result = await wheelService.spinWheel(selectedCharacterId, selectedJackpotId, useFreeSpin);

      if (!result.success) {
        setError(result.error || t("spinError"));
        setSpinning(false);
        return;
      }

      // Find the prize index in the wheel
      const prizeIndex = config.prizes.findIndex((p) => p.id === result.prize?.id);
      setResultIndex(prizeIndex >= 0 ? prizeIndex : 0);
      setSpinResult(result);

      // Update config with new values after animation
      spinTimerRef.current = setTimeout(() => {
        setConfig((prev) => prev ? {
          ...prev,
          userSpinsRemaining: result.spinsRemaining,
          pityCount: result.pityCount,
          freeSpinAvailable: false,
        } : prev);
        setSpinning(false);
        spinTimerRef.current = null;
      }, 5500);
    } catch {
      setError(t("spinError"));
      setSpinning(false);
    }
  }, [config, selectedCharacterId, selectedJackpotId, t]);

  const jackpotPrizes = useMemo(
    () => config?.prizes.filter((p) => p.prizeType === "Jackpot") ?? [],
    [config?.prizes],
  );

  if (!user) return null;
  if (!config) {
    return (
      <div className="flex-1 flex items-center justify-center pt-[100px]">
        <div className="w-8 h-8 border-2 border-[#6bbcf3] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1 pt-[80px] sm:pt-[100px] pb-12 px-4">
      <div className="max-w-[1200px] mx-auto">
        {/* Title */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-white font-bold text-[28px] sm:text-[36px] lg:text-[42px]">
            {t("title")}
          </h1>
          <p className="text-[#a4b4cb] text-[14px] sm:text-[16px] mt-2">
            {t("subtitle")}
          </p>
        </div>

        {/* Main 3-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-6 lg:gap-8">
          {/* Left column — Select Character + Rewards */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            {/* Character Selector */}
            <div className="self-center w-full">
              <WheelSectionTitle title={t("selectCharacter")} subtitle={t("selectCharacterDesc")} />
              <div className="mt-3">
                <CharacterSelector
                  characters={user.characters}
                  selectedId={selectedCharacterId}
                  onSelect={setSelectedCharacterId}
                />
              </div>
            </div>

            {/* Rewards Carousel */}
            <div>
              <WheelSectionTitle title={t("rewards")} subtitle={t("rewardsDesc")} />
              <div className="mt-3">
                <RewardsCarousel
                  jackpotPrizes={jackpotPrizes}
                  selectedId={selectedJackpotId}
                  onSelect={setSelectedJackpotId}
                />
              </div>
            </div>
          </div>

          {/* Center column — Wheel + Spins Progress */}
          <div className="flex flex-col items-center order-1 lg:order-2">
            <FortuneWheel
              prizes={config.prizes}
              spinning={spinning}
              onSpin={handleSpin}
              resultIndex={resultIndex}
              disabled={!selectedCharacterId || !selectedJackpotId}
            />

            {/* Spins Progress */}
            <SpinsProgress
              pityCount={config.pityCount}
              pityThreshold={config.pityThreshold}
            />

            {/* Free spin indicator */}
            {config.freeSpinAvailable && (
              <div className="mt-3 px-4 py-2 rounded-lg bg-[#4ade80]/10 border border-[#4ade80]/30">
                <span className="text-[#4ade80] text-[13px] font-semibold">
                  {t("freeSpinAvailable")}
                </span>
              </div>
            )}

            {/* Spin cost */}
            {!config.freeSpinAvailable && (
              <p className="text-[#a4b4cb] text-[13px] mt-3">
                {t("spinsLeft", { cost: config.spinCost, remaining: config.userSpinsRemaining })}
              </p>
            )}

            {/* Error display */}
            {error && (
              <div className="mt-3 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30">
                <span className="text-red-400 text-[13px]">{error}</span>
              </div>
            )}

            {/* Win display */}
            {spinResult?.prize && !spinning && (
              <div className="mt-4 px-6 py-3 rounded-xl bg-[#fecc08]/10 border border-[#fecc08]/30 text-center">
                <p className="text-[#fecc08] font-bold text-[16px]">
                  {spinResult.isJackpot ? t("jackpotWon") : t("youWon")}
                </p>
                <p className="text-white text-[14px] mt-1">
                  {getPrizeName(spinResult.prize)}
                </p>
              </div>
            )}
          </div>

          {/* Right column — Jackpot Rewards */}
          <div className="order-3">
            <JackpotRewards prizes={jackpotPrizes} />
          </div>
        </div>

        {/* How it works */}
        <div className="mt-10 sm:mt-14">
          <HowItWorks pityThreshold={config.pityThreshold} />
        </div>
      </div>
    </div>
  );
}
