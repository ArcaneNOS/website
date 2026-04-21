"use client";

import { useTranslations } from "next-intl";
import { DailyRewardCard, type RewardState } from "@/components/daily-rewards/daily-reward-card";
import { imgDailyRewardChest, imgDailyRewardJackpotChest, imgRectangle } from "@/lib/assets";

function LegendItem({
  label,
  toneClassName,
}: {
  label: string;
  toneClassName: string;
}) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a4b4cb]">
      <span className={`h-2.5 w-2.5 rounded-full ${toneClassName}`} />
      {label}
    </span>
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
  return (
    <div
      className="flex-1 bg-cover bg-center bg-no-repeat px-4 pb-12 pt-[80px] sm:pt-[100px]"
      style={{ backgroundImage: `url(${imgRectangle})` }}
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-8 text-center sm:mb-10">
          <h1 className="text-[28px] font-bold text-white sm:text-[36px] lg:text-[42px]">
            {t("title")}
          </h1>
          <p className="mx-auto mt-2 max-w-[780px] text-[14px] text-[#a4b4cb] sm:text-[16px]">
            {t("subtitle")}
          </p>
        </div>

        <section className="rounded-[12px] border border-[rgba(156,199,255,0.3)] bg-[#060e24]/90 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <LegendItem label={t("claimedState")} toneClassName="bg-[#32c36c]" />
            <LegendItem label={t("availableState")} toneClassName="bg-[#6bbcf3]" />
            <LegendItem label={t("lockedState")} toneClassName="bg-[#6f80a7]" />
            <LegendItem label={t("jackpotState")} toneClassName="bg-[#fecc08]" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[rgba(107,188,243,0.12)] pt-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-6 xl:grid-cols-5 2xl:grid-cols-6">
            {trackRewards.map((reward) => (
              <DailyRewardCard
                key={reward.day}
                day={reward.day}
                dayTag={t("dayTag")}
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
                buttonLabel={reward.state === "claimed" ? t("claimedState") : t("claimButton")}
                buttonTone={reward.state === "claimed" ? "muted" : "default"}
                buttonDisabled={reward.state !== "available"}
                isJackpot={reward.isJackpot}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
