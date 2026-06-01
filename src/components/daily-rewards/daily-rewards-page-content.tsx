"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Flame, Flag, Lock } from "lucide-react";
import {
  imgDailyRewardChest,
  imgDailyRewardJackpotChest,
  imgWheelBg,
} from "@/lib/assets";
import { ArcaneButton } from "@/components/ui/arcane-button";

/* Hallmark pre-emit critique: P4 H5 E4 S5 R5 V4 */

const chestFilters = [
  "hue-rotate(202deg) saturate(1.25) brightness(1.12)",
  "hue-rotate(0deg) saturate(0.72) brightness(0.82)",
  "hue-rotate(198deg) saturate(1.2) brightness(1.12)",
  "hue-rotate(92deg) saturate(1.05) brightness(0.88)",
  "hue-rotate(348deg) saturate(1.65) brightness(1.16)",
  "hue-rotate(200deg) saturate(1.28) brightness(1.08)",
  "hue-rotate(255deg) saturate(1.55) brightness(1.08)",
  "hue-rotate(203deg) saturate(1.05) brightness(1.02)",
  "hue-rotate(30deg) saturate(1.45) brightness(1.03)",
  "hue-rotate(214deg) saturate(1.7) brightness(1.12)",
  "hue-rotate(262deg) saturate(1.55) brightness(1.12)",
  "hue-rotate(348deg) saturate(1.6) brightness(1.16)",
  "hue-rotate(92deg) saturate(1.02) brightness(0.88)",
  "hue-rotate(210deg) saturate(1.75) brightness(1.16)",
  "hue-rotate(258deg) saturate(1.2) brightness(1.04)",
  "hue-rotate(178deg) saturate(1.12) brightness(0.98)",
  "hue-rotate(348deg) saturate(1.52) brightness(1.08)",
  "hue-rotate(205deg) saturate(1.05) brightness(0.98)",
  "hue-rotate(26deg) saturate(0.62) brightness(0.72)",
  "hue-rotate(268deg) saturate(1.15) brightness(0.92)",
  "hue-rotate(348deg) saturate(1.58) brightness(1.08)",
  "hue-rotate(202deg) saturate(1.22) brightness(1.1)",
  "hue-rotate(252deg) saturate(1.5) brightness(1.05)",
  "hue-rotate(92deg) saturate(0.98) brightness(0.86)",
  "hue-rotate(260deg) saturate(1.45) brightness(1.02)",
  "hue-rotate(178deg) saturate(1.12) brightness(0.96)",
  "hue-rotate(348deg) saturate(1.55) brightness(1.08)",
  "hue-rotate(202deg) saturate(1.2) brightness(1.1)",
  "hue-rotate(214deg) saturate(1.65) brightness(1.15)",
  "hue-rotate(255deg) saturate(1.3) brightness(0.94)",
];

const rewards = Array.from({ length: 30 }, (_, index) => {
  const day = index + 1;

  return {
    day,
    imageSrc: day === 30 || day === 10 || day === 14 || day === 29 ? imgDailyRewardJackpotChest : imgDailyRewardChest,
    filter: chestFilters[index],
  };
});

function StreakCard({
  streakLabel,
  daysLabel,
  continueStreak,
}: {
  streakLabel: string;
  daysLabel: string;
  continueStreak: string;
}) {
  return (
    <aside className="w-full rounded-md border border-[rgba(129,149,196,0.2)] bg-[rgba(10,20,37,0.66)] px-5 py-5 md:max-w-[315px]">
      <p className="text-[13px] font-semibold text-[#d8deea]">{streakLabel}</p>
      <div className="mt-3 flex items-center gap-2">
        <Flame size={30} fill="#ff654a" strokeWidth={1.8} className="text-[#ff654a]" />
        <span className="text-[34px] font-extrabold leading-none text-[#5f8dff]">0</span>
        <span className="pt-2 text-[16px] font-extrabold text-white">{daysLabel}</span>
      </div>
      <p className="mt-3 text-[12px] font-semibold text-[#c7cedd]">{continueStreak}</p>
    </aside>
  );
}

function RewardCard({
  day,
  dayLabel,
  claimLabel,
  imageSrc,
  filter,
}: {
  day: number;
  dayLabel: string;
  claimLabel: string;
  imageSrc: string;
  filter: string;
}) {
  const isActive = day === 1;

  return (
    <article
      className={`flex h-[174px] min-w-0 flex-col items-center rounded-md border bg-[rgba(9,19,35,0.68)] px-2 pb-3 pt-4 ${
        isActive
          ? "border-[#4b7fff] shadow-[inset_0_0_0_1px_rgba(115,160,255,0.38)]"
          : "border-[rgba(129,149,196,0.17)]"
      }`}
    >
      <h3 className="text-[13px] font-extrabold leading-none text-white">{dayLabel}</h3>
      <div className="mt-5 flex h-[78px] w-full items-center justify-center">
        <Image
          src={imageSrc}
          alt=""
          width={92}
          height={92}
          unoptimized
          className="h-[76px] w-auto object-contain"
          style={{ filter }}
        />
      </div>
      {isActive ? (
        <ArcaneButton type="button" size="sm" className="mt-auto" aria-label={claimLabel}>
          {claimLabel}
        </ArcaneButton>
      ) : (
        <Lock size={16} strokeWidth={2.4} className="mt-auto text-white" />
      )}
    </article>
  );
}

function ResetNotice({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex min-h-[78px] items-center gap-5 rounded-md border border-[rgba(129,149,196,0.18)] bg-[rgba(10,20,37,0.58)] px-6 py-4">
      <div className="flex size-[43px] shrink-0 items-center justify-center rounded-full bg-[#113a9a] text-[#5b8dff]">
        <Flag size={20} fill="currentColor" strokeWidth={1.8} />
      </div>
      <div className="min-w-0">
        <p className="text-[15px] font-extrabold text-[#6f99ff]">{title}</p>
        <p className="mt-1 text-[13px] font-semibold text-white">{body}</p>
      </div>
    </div>
  );
}

export function DailyRewardsPageContent() {
  const t = useTranslations("dailyRewards");

  return (
    <div
      className="flex-1 overflow-x-clip bg-cover bg-center bg-no-repeat px-5 pb-[72px] pt-[112px] sm:px-8 lg:px-[58px]"
      style={{ backgroundImage: `url(${imgWheelBg})` }}
    >
      <section className="mx-auto w-full max-w-[1190px]">
        <header className="grid gap-6 md:grid-cols-[minmax(0,1fr)_315px] md:items-start">
          <div className="min-w-0">
            <h1 className="text-[32px] font-extrabold leading-none text-white">{t("title")}</h1>
            <p className="mt-5 max-w-[440px] text-[14px] font-semibold leading-7 text-[#e2e7f0]">
              {t("subtitle")}
            </p>
          </div>
          <StreakCard streakLabel={t("streakLabel")} daysLabel={t("daysLabel")} continueStreak={t("continueStreak")} />
        </header>

        <div className="mt-[62px] h-px bg-[rgba(129,149,196,0.2)]" />

        <section className="mt-9">
          <h2 className="text-[20px] font-extrabold leading-none text-white">{t("trackHeading")}</h2>
          <div className="daily-rewards-grid mt-8 grid gap-x-[14px] gap-y-4">
            {rewards.map((reward) => (
              <RewardCard
                key={reward.day}
                day={reward.day}
                dayLabel={t("day", { day: reward.day })}
                claimLabel={t("claimButton")}
                imageSrc={reward.imageSrc}
                filter={reward.filter}
              />
            ))}
          </div>
        </section>

        <div className="mt-6">
          <ResetNotice title={t("resetTitle")} body={t("resetBody")} />
        </div>
      </section>
    </div>
  );
}
