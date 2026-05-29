"use client";

import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { useTranslations } from "next-intl";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { CharacterSelector } from "@/components/wheel/character-selector";
import { FortuneWheel } from "@/components/wheel/fortune-wheel";
import { SpinsProgress } from "@/components/wheel/spins-progress";
import { RewardsCarousel } from "@/components/wheel/rewards-carousel";
import { JackpotRewards } from "@/components/wheel/jackpot-rewards";
import { HowItWorks } from "@/components/wheel/how-it-works";
import { WheelSectionTitle } from "@/components/wheel/wheel-section-title";
import { getPrizeName } from "@/lib/wheel-utils";
import type { SpinResponse } from "@/types/api";
import { imgWheelBg } from "@/lib/assets";
import { useWheelConfig, useSpinWheel } from "@/hooks/use-wheel";

export default function WheelPage() {
  const t = useTranslations("wheel");
  const { user } = useAuthGuard();

  const { config, error: configError, updateConfig } = useWheelConfig();
  const { trigger: doSpin } = useSpinWheel();

  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(null);
  const [selectedJackpotId, setSelectedJackpotId] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [resultIndex, setResultIndex] = useState<number | null>(null);
  const [spinResult, setSpinResult] = useState<SpinResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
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

  const effectiveCharacterId = selectedCharacterId ?? characters[0]?.id ?? null;
  const effectiveJackpotId = selectedJackpotId ?? jackpotPrizes[0]?.id ?? null;
  const selectedJackpotPrize = jackpotPrizes.find((p) => p.id === effectiveJackpotId) ?? null;

  const handleSpin = useCallback(async () => {
    if (!config || !effectiveCharacterId || !effectiveJackpotId) {
      if (!effectiveCharacterId) setError(t("noCharacterSelected"));
      else if (!effectiveJackpotId) setError(t("noJackpotSelected"));
      return;
    }

    setError(null);
    setSpinning(true);
    setResultIndex(null);
    setSpinResult(null);

    try {
      const useFreeSpin = config.freeSpinAvailable;
      const result = await doSpin({
        characterId: effectiveCharacterId,
        jackpotId: effectiveJackpotId,
        useFreeSpin,
      });

      if (!result.success) {
        setError(result.error || t("spinError"));
        setSpinning(false);
        return;
      }

      const prizeIndex = config.prizes.findIndex((p) => p.id === result.prize?.id);
      setResultIndex(prizeIndex >= 0 ? prizeIndex : 0);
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
  }, [config, effectiveCharacterId, effectiveJackpotId, t, doSpin, updateConfig]);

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
              remaining: config.userSpinsRemaining.toLocaleString(),
            })}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(300px,525px)_minmax(360px,462px)_minmax(320px,513px)] lg:justify-center xl:gap-12 min-[1800px]:block">
          <div className="order-2 flex flex-col gap-12 lg:order-1 min-[1800px]:contents">
            <div className="w-full max-w-[452px] min-[1800px]:absolute min-[1800px]:left-[22px] min-[1800px]:top-[244px] min-[1800px]:w-[452px]">
              <WheelSectionTitle title={t("selectCharacter")} subtitle="Choose your hero to continue" />
              <div className="mt-5">
                <CharacterSelector
                  characters={characters}
                  selectedId={effectiveCharacterId}
                  onSelect={setSelectedCharacterId}
                />
              </div>
            </div>

            <div className="w-full max-w-[525px] min-[1800px]:absolute min-[1800px]:left-0 min-[1800px]:top-[641px] min-[1800px]:w-[525px]">
              <WheelSectionTitle title={t("rewards")} subtitle={t("rewardsDesc")} />
              <div className="mt-9">
                <RewardsCarousel
                  prizes={rewardPrizes}
                />
              </div>
            </div>
          </div>

          <div className="order-1 flex flex-col items-center gap-8 lg:order-2 min-[1800px]:absolute min-[1800px]:left-[608px] min-[1800px]:top-[226px] min-[1800px]:w-[462px] min-[1800px]:gap-[67px]">
            <FortuneWheel
              prizes={config.prizes}
              selectedJackpotPrize={selectedJackpotPrize}
              spinning={spinning}
              onSpin={handleSpin}
              resultIndex={resultIndex}
              disabled={!effectiveCharacterId || !effectiveJackpotId}
            />

            <div className="flex flex-col items-center gap-3">
              <SpinsProgress pityCount={config.pityCount} pityThreshold={config.pityThreshold} />

              {config.freeSpinAvailable && (
                <div className="rounded-[8px] border border-[#4ade80]/30 bg-[#4ade80]/10 px-4 py-2">
                  <span className="text-[13px] font-semibold text-[#4ade80]">
                    {t("freeSpinAvailable")}
                  </span>
                </div>
              )}

              {error && (
                <div className="rounded-[8px] border border-red-500/30 bg-red-500/10 px-4 py-2">
                  <span className="text-[13px] text-red-400">{error}</span>
                </div>
              )}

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
              selectedId={effectiveJackpotId}
              onSelect={setSelectedJackpotId}
            />
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1454px] min-[1800px]:absolute min-[1800px]:left-[110px] min-[1800px]:top-[954px]">
          <HowItWorks pityThreshold={config.pityThreshold} />
        </div>
      </div>
    </div>
  );
}
