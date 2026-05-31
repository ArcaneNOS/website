"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { DailyRewardCard, type RewardState } from "@/components/daily-rewards/daily-reward-card";
import { ArcaneButton } from "@/components/ui/arcane-button";
import {
  imgDailyRewardChest,
  imgDailyRewardJackpotChest,
  imgHowItWorksBg,
  imgWheelBg,
} from "@/lib/assets";
import { cn } from "@/lib/utils";

function Panel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0 max-w-full rounded-xl border border-[#1a3a6a] bg-[#0a1e3d]/80", className)}>
      {children}
    </div>
  );
}

function ItemSlot({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex aspect-square items-center justify-center rounded-lg border border-[#1a3a6a] bg-[#071632]",
        "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),0_14px_30px_rgba(0,0,0,0.28)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="min-w-0">
      <h3 className="text-[18px] font-semibold text-white sm:text-[20px]">{title}</h3>
      {subtitle && <p className="mt-1 text-[13px] leading-6 text-[#a4b4cb] sm:text-[14px]">{subtitle}</p>}
    </div>
  );
}

function LegendItem({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  return (
    <span
      className={cn(
        "border-l-2 pl-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#a4b4cb]",
        className,
      )}
    >
      {label}
    </span>
  );
}

function StepRow({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="border-l-2 border-[#6bbcf3]/45 pl-4">
      <span className="block text-[14px] font-semibold text-white">{title}</span>
      <span className="mt-1 block text-[13px] leading-6 text-[#a4b4cb]">{body}</span>
    </div>
  );
}

export function DailyRewardsPageContent() {
  const t = useTranslations("dailyRewards");

  const claimedDays = 11;
  const currentDay = claimedDays + 1;

  const rewardCycle = [
    { title: t("rewardArcaneCoins"), value: "+120" },
    { title: t("rewardMysteryFeathers"), value: "x1" },
    { title: t("rewardUpgradeScrolls"), value: "x2" },
    { title: t("rewardRaidSupplies"), value: "x1" },
    { title: t("rewardPetTreats"), value: "x4" },
    { title: t("rewardArcaneCoins"), value: "+180" },
    { title: t("rewardCostumeDyes"), value: "x2" },
    { title: t("rewardRuneFragments"), value: "x5" },
  ];

  const trackRewards = Array.from({ length: 29 }, (_, index) => {
    const day = index + 1;
    const reward = rewardCycle[index % rewardCycle.length];
    const state: RewardState =
      day <= claimedDays ? "claimed" : day === currentDay ? "available" : "locked";

    return {
      day,
      title: reward.title,
      value: reward.value,
      state,
      imageSrc: imgDailyRewardChest,
      isJackpot: false,
    };
  });

  trackRewards.push({
    day: 30,
    title: t("rewardJackpotBundle"),
    value: "x1",
    state: "locked" as RewardState,
    imageSrc: imgDailyRewardJackpotChest,
    isJackpot: true,
  });

  const claimedPercent = Math.round((claimedDays / 30) * 100);
  const daysToJackpot = Math.max(30 - currentDay, 0);
  const jackpotProgressLabel = t("claimedValue", { count: claimedDays });
  const jackpotRemainingLabel = t("daysToJackpotValue", { count: daysToJackpot });

  return (
    <div
      className="flex-1 overflow-x-clip bg-cover bg-center bg-no-repeat px-4 pb-12 pt-[80px] sm:pt-[100px]"
      style={{ backgroundImage: `url(${imgWheelBg})` }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="text-[28px] font-bold text-white sm:text-[36px] lg:text-[42px]">
            {t("title")}
          </h1>
          <p className="mx-auto mt-2 max-w-[620px] text-[14px] text-[#a4b4cb] sm:text-[16px]">
            {t("subtitle")}
          </p>
        </div>

        <div className="flex min-w-0 justify-center">
          <div className="flex w-full max-w-[620px] min-w-0 flex-col items-center">
            <div className="relative flex min-h-[340px] w-full max-w-[430px] items-center justify-center overflow-hidden sm:min-h-[390px]">
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div
                  className="h-[250px] w-[250px] rounded-full opacity-35 sm:h-[300px] sm:w-[300px]"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(107,188,243,0.28) 0%, rgba(10,30,61,0.5) 42%, transparent 72%)",
                  }}
                />
              </div>
              <div className="relative flex flex-col items-center text-center">
                <p className="mb-3 rounded-full border border-[#6bbcf3]/30 bg-[#6bbcf3]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#6bbcf3]">
                  {t("currentDayLabel")}
                </p>
                <ItemSlot className="h-[132px] w-[132px] border-[#6bbcf3]/45 bg-[#081936]/95 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05),0_0_34px_rgba(107,188,243,0.18),0_18px_34px_rgba(0,0,0,0.34)] sm:h-[150px] sm:w-[150px]">
                  <Image
                    src={imgDailyRewardChest}
                    alt={t("standardChestImageAlt")}
                    width={150}
                    height={150}
                    priority
                    unoptimized
                    className="h-[104px] w-auto object-contain sm:h-[118px]"
                  />
                </ItemSlot>
                <h2 className="mt-2 text-[28px] font-extrabold leading-none text-white sm:text-[34px]">
                  {t("day", { day: currentDay })}
                </h2>
                <div className="mt-5">
                  <ArcaneButton type="button" size="lg">
                    {t("claimButton")}
                  </ArcaneButton>
                </div>
              </div>
            </div>

            <Panel className="mt-5 w-full px-5 py-4 sm:max-w-[400px]">
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="text-[14px] font-semibold text-white">{jackpotProgressLabel}</p>
                <p className="text-[13px] font-semibold text-[#fecc08]">{jackpotRemainingLabel}</p>
              </div>
              <div className="relative h-3 overflow-hidden rounded-full bg-[#0a1535]">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#3a7acf] to-[#6bbcf3] transition-all duration-500"
                  style={{ width: `${claimedPercent}%` }}
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[12px] text-[#a4b4cb]">
                <span>{claimedDays}/30</span>
                <span>{claimedPercent}%</span>
              </div>
            </Panel>
          </div>

        </div>

        <div className="mt-10 sm:mt-14">
          <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading title={t("trackTitle")} subtitle={t("trackSubtitle")} />
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <LegendItem label={t("claimedState")} className="border-[#4ade80]" />
              <LegendItem label={t("availableState")} className="border-[#6bbcf3]" />
              <LegendItem label={t("lockedState")} className="border-[#6f80a7]" />
              <LegendItem label={t("jackpotState")} className="border-[#fecc08]" />
            </div>
          </div>
          <Panel className="p-3 sm:p-4">
            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(108px, 1fr))" }}
            >
              {trackRewards.map((reward) => (
                <DailyRewardCard
                  key={reward.day}
                  day={reward.day}
                  dayTag={t("dayTag")}
                  title={reward.title}
                  value={reward.value}
                  state={reward.state}
                  imageSrc={reward.imageSrc}
                  statusLabel={
                    reward.isJackpot
                      ? t("jackpotState")
                      : reward.state === "claimed"
                        ? t("claimedState")
                        : reward.state === "available"
                          ? t("availableState")
                          : t("lockedState")
                  }
                  isJackpot={reward.isJackpot}
                />
              ))}
            </div>
          </Panel>
        </div>

        <div
          className="mt-10 bg-cover bg-center bg-no-repeat px-6 py-6 sm:px-[10%] sm:py-8"
          style={{ backgroundImage: `url(${imgHowItWorksBg})` }}
        >
          <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:items-start">
            <div>
              <h3 className="text-[20px] font-semibold text-white sm:text-[24px]">
                {t("howItWorksTitle")}
              </h3>
              <p className="mt-1 text-[13px] font-semibold text-[#a4b4cb] sm:text-[14px]">
                {t("howItWorksSubtitle")}
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              <StepRow title={t("stepOneTitle")} body={t("stepOneBody")} />
              <StepRow title={t("stepTwoTitle")} body={t("stepTwoBody")} />
              <StepRow title={t("stepThreeTitle")} body={t("stepThreeBody")} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
