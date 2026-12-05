"use client";

import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { useTranslations } from "next-intl";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuth } from "@/features/auth/auth-provider";
import { useAuthGuard } from "@/features/auth/use-auth-guard";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { CharacterSelector } from "@/features/wheel/components/character-selector";
import { FortuneWheel } from "@/features/wheel/components/fortune-wheel";
import { SpinsProgress } from "@/features/wheel/components/spins-progress";
import { RewardsCarousel } from "@/features/wheel/components/rewards-carousel";
import { JackpotRewards } from "@/features/wheel/components/jackpot-rewards";
import { HowItWorks } from "@/features/wheel/components/how-it-works";
import { WheelSectionTitle } from "@/features/wheel/components/wheel-section-title";
import { CharacterSelectionWarningDialog } from "@/features/characters/character-selection-warning-dialog";
import { getPrizeName } from "@/features/wheel/wheel-utils";
import type { SpinResponse, WheelSlice } from "@/features/wheel/types";
import { imgWheelBg } from "@/lib/assets";
import { useWheelConfig, useSpinWheel } from "@/features/wheel/use-wheel";

export default function WheelPage() {
  const t = useTranslations("wheel");
  const { user } = useAuthGuard();
  const { updateUserCoins } = useAuth();

  const { config, error: configError, updateConfig } = useWheelConfig();
  const { trigger: doSpin } = useSpinWheel();

  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [resultIndex, setResultIndex] = useState<number | null>(null);
  const [spinResult, setSpinResult] = useState<SpinResponse | null>(null);
  const [spinSlices, setSpinSlices] = useState<WheelSlice[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [characterWarningOpen, setCharacterWarningOpen] = useState(false);
  const spinTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current) clearTimeout(spinTimerRef.current);
    };
  }, []);

  const jackpotPrizes = useMemo(
    () => config?.prizes.filter((p) => p.prizeType === "Jackpot") ?? [],
    [config?.prizes],
  );
  const rewardPrizes = useMemo(
    () => config?.prizes.filter((p) => p.prizeType !== "Jackpot") ?? [],
    [config?.prizes],
  );
  const characters = user?.characters ?? [];

  const effectiveCharacterId = selectedCharacterId;

  const handleSpin = useCallback(async () => {
    if (!config) return;

    if (!effectiveCharacterId) {
      setError(null);
      setCharacterWarningOpen(true);
      return;
    }

    setError(null);
    setSpinning(true);
    setResultIndex(null);
    setSpinResult(null);
    setSpinSlices([]);

    try {
      const result = await doSpin({
        characterId: effectiveCharacterId,
        useFreeSpin: false,
      });

      if (!result.success) {
        setError(result.error || t("spinError"));
        setSpinning(false);
        return;
      }

      if (Number.isFinite(result.newBalance)) {
        updateUserCoins(result.newBalance);
      }

      const resultSlices = result.slices ?? [];
      setSpinSlices(resultSlices);
      setResultIndex(Number.isInteger(result.landingSliceIndex) ? result.landingSliceIndex : 0);
      setSpinResult(result);

      spinTimerRef.current = setTimeout(() => {
        updateConfig(result);
        setSpinning(false);
        spinTimerRef.current = null;
      }, 5500);
    } catch {
      setError(t("spinError"));
      setSpinning(false);
    }
  }, [config, effectiveCharacterId, t, doSpin, updateConfig, updateUserCoins]);

  if (!user) return <ProtectedRouteFallback />;
  if (configError) {
    return (
      <div className="flex flex-1 items-center justify-center pt-[100px]">
        <p className="text-[14px] text-red-400">{t("loadError")}</p>
      </div>
    );
  }
  if (!config) {
    return (
      <div className="flex flex-1 items-center justify-center pt-[100px]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div
      className="relative flex-1 overflow-x-hidden bg-[#001030] bg-cover bg-top bg-no-repeat px-4 pb-14 pt-[100px] sm:pt-[130px] xl:pt-[155px] min-[1800px]:pt-[180px]"
      style={{ backgroundImage: `url(${imgWheelBg})` }}
    >
      <div className="relative mx-auto flex w-full max-w-[1695px] flex-col gap-10 min-[1800px]:block min-[1800px]:min-h-[1216px]">
        <div className="mx-auto flex w-full max-w-[360px] flex-col items-center justify-center gap-2 text-center text-white min-[1800px]:absolute min-[1800px]:left-[711px] min-[1800px]:top-0 min-[1800px]:w-[254px]">
          <h1 className="whitespace-nowrap text-[34px] font-semibold leading-normal sm:text-[40px]">
            {t("title")}
          </h1>
          <p className="w-full text-[16px] font-semibold leading-normal">
            {t("subtitle")}
          </p>
          <p className="w-full text-[13px] font-semibold leading-normal text-[#7fb5ff]">
            {t("spinsLeft", {
              cost: config.spinCost.toLocaleString(),
            })}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(300px,525px)_minmax(360px,462px)_minmax(320px,513px)] lg:justify-center xl:gap-12 min-[1800px]:block">
          <div className="contents lg:order-1 lg:flex lg:flex-col lg:gap-12 min-[1800px]:contents">
            <div className="order-2 w-full max-w-[452px] lg:order-none min-[1800px]:absolute min-[1800px]:left-[22px] min-[1800px]:top-[244px] min-[1800px]:w-[452px]">
              <WheelSectionTitle title={t("selectCharacter")} subtitle="Choose your hero to continue" />
              <div className="mt-5">
                <CharacterSelector
                  characters={characters}
                  selectedId={selectedCharacterId}
                  onSelect={setSelectedCharacterId}
                />
              </div>
            </div>

            <div className="order-4 w-full max-w-[525px] lg:order-none min-[1800px]:absolute min-[1800px]:left-0 min-[1800px]:top-[641px] min-[1800px]:w-[525px]">
              <WheelSectionTitle title={t("rewards")} subtitle={t("rewardsDesc")} />
              <div className="mt-9">
                <RewardsCarousel
                  prizes={rewardPrizes}
                />
              </div>
            </div>
          </div>

          <div className="relative order-1 flex flex-col items-center gap-8 lg:order-2 min-[1800px]:absolute min-[1800px]:left-[608px] min-[1800px]:top-[226px] min-[1800px]:w-[462px] min-[1800px]:gap-[67px]">
            {error && (
              <div className="z-30 w-full max-w-[min(100%,462px)] rounded-[8px] border border-red-500/30 bg-red-500/10 px-4 py-2 text-center">
                <span className="block break-words text-[13px] leading-snug text-red-400">{error}</span>
              </div>
            )}

            <FortuneWheel
              slices={spinSlices}
              spinning={spinning}
              onSpin={handleSpin}
              resultIndex={resultIndex}
            />

            <div className="flex w-full flex-col items-center gap-3">
              <SpinsProgress pityCount={config.pityCount} pityThreshold={config.pityThreshold} />

              {spinResult?.prize && !spinning && (
                <div className="rounded-[10px] border border-[#fecc08]/30 bg-[#fecc08]/10 px-6 py-3 text-center">
                  <p className="text-[16px] font-bold text-[#fecc08]">
                    {spinResult.isJackpot ? t("jackpotWon") : t("youWon")}
                  </p>
                  <p className="mt-1 text-[14px] text-white">
                    {getPrizeName(spinResult.prize)}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="order-3 flex justify-center min-[1800px]:absolute min-[1800px]:left-[1153px] min-[1800px]:top-[96px] min-[1800px]:w-[513px]">
            <JackpotRewards
              prizes={jackpotPrizes}
            />
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1454px] min-[1800px]:absolute min-[1800px]:left-[110px] min-[1800px]:top-[954px]">
          <HowItWorks pityThreshold={config.pityThreshold} />
        </div>
      </div>
      <CharacterSelectionWarningDialog
        open={characterWarningOpen}
        onOpenChange={setCharacterWarningOpen}
        title={t("selectCharacter")}
        message={characters.length === 0 ? t("noCharactersAvailable") : t("characterRequired")}
        actionLabel={t("selectCharacter")}
      />
    </div>
  );
}
