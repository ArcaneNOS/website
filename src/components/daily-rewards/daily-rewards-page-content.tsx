"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Flame, Flag, Lock } from "lucide-react";
import {
  imgDailyRewardChest,
  imgDailyRewardJackpotChest,
  imgWheelBg,
} from "@/lib/assets";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { ArcaneButton } from "@/components/ui/arcane-button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/components/providers/auth-provider";
import { createPreviewDailyRewardsStatus } from "@/lib/daily-rewards";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { useDailyRewards } from "@/hooks/use-daily-rewards";
import { CharacterSelectionWarningDialog } from "@/components/character-selection-warning-dialog";
import type { Character, DailyRewardEntry, DailyRewardState, DailyRewardTier, DailyRewardWonReward } from "@/types/api";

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

const EMPTY_CHARACTERS: Character[] = [];

function getRewardImageSrc(day: number) {
  return day === 30 || day === 10 || day === 14 || day === 29 ? imgDailyRewardJackpotChest : imgDailyRewardChest;
}

function StreakCard({
  streakLabel,
  daysLabel,
  continueStreak,
  streak,
}: {
  streakLabel: string;
  daysLabel: string;
  continueStreak: string;
  streak: number;
}) {
  return (
    <aside className="w-full rounded-md border border-[rgba(129,149,196,0.2)] bg-[rgba(10,20,37,0.66)] px-5 py-5 md:max-w-[315px]">
      <p className="text-[13px] font-semibold text-[#d8deea]">{streakLabel}</p>
      <div className="mt-3 flex items-center gap-2">
        <Flame size={30} fill="#ff654a" strokeWidth={1.8} className="text-[#ff654a]" />
        <span className="text-[34px] font-extrabold leading-none text-[#5f8dff]">{streak}</span>
        <span className="pt-2 text-[16px] font-extrabold text-white">{daysLabel}</span>
      </div>
      <p className="mt-3 text-[12px] font-semibold text-[#c7cedd]">{continueStreak}</p>
    </aside>
  );
}

function RewardCard({
  dayLabel,
  claimLabel,
  tierLabel,
  state,
  imageSrc,
  filter,
  onClaim,
}: {
  dayLabel: string;
  claimLabel: string;
  tierLabel: string;
  state: DailyRewardState;
  imageSrc: string;
  filter: string;
  onClaim: () => void;
}) {
  return (
    <article
      className={`flex h-[174px] min-w-0 flex-col items-center rounded-md border bg-[rgba(9,19,35,0.68)] px-2 pb-3 pt-4 ${
        state === "available"
          ? "border-[#4b7fff] shadow-[inset_0_0_0_1px_rgba(115,160,255,0.38)]"
          : state === "claimed"
            ? "border-[#4ade80]/45 shadow-[inset_0_0_0_1px_rgba(74,222,128,0.12)]"
            : "border-[rgba(129,149,196,0.17)]"
      }`}
    >
      <h3 className="text-[13px] font-extrabold leading-none text-white">{dayLabel}</h3>
      <p className="mt-2 max-w-full truncate text-[10px] font-bold uppercase tracking-[0.08em] text-[#6f99ff]">
        {tierLabel}
      </p>
      <div className="mt-2 flex h-[72px] w-full items-center justify-center">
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
      {state === "available" ? (
        <ArcaneButton type="button" size="sm" className="mt-auto" aria-label={claimLabel} onClick={onClaim}>
          {claimLabel}
        </ArcaneButton>
      ) : state === "claimed" ? (
        <Check size={16} strokeWidth={2.8} className="mt-auto text-[#4ade80]" />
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

function DailyRewardWonDialog({
  open,
  onOpenChange,
  reward,
  title,
  body,
  closeLabel,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reward: DailyRewardWonReward | null;
  title: string;
  body: string;
  closeLabel: string;
}) {
  const iconSrc = reward?.icon || imgDailyRewardChest;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[390px] rounded-md border border-[#5d86ff] bg-[#07152d] px-6 py-6 text-center shadow-[0_24px_64px_rgba(0,0,0,0.46)]"
        showCloseButton
      >
        <DialogTitle className="text-[24px] font-extrabold leading-tight text-white">
          {title}
        </DialogTitle>
        <DialogDescription className="text-[13px] font-semibold leading-6 text-[#c9d6f1]">
          {body}
        </DialogDescription>
        {reward && (
          <div className="mt-5 rounded-md border border-[rgba(129,149,196,0.22)] bg-[rgba(11,24,44,0.84)] px-4 py-4">
            <div className="mx-auto flex size-[86px] items-center justify-center rounded-md border border-[rgba(129,149,196,0.26)] bg-[#0b1830]">
              <Image
                src={iconSrc}
                alt=""
                width={64}
                height={64}
                unoptimized
                className="h-[58px] w-[58px] object-contain"
              />
            </div>
            <p className="mt-4 text-[16px] font-extrabold leading-6 text-white">{reward.name}</p>
            <p className="mt-1 text-[15px] font-extrabold text-[#9f5cff]">x{reward.amount}</p>
          </div>
        )}
        <div className="mt-5 flex justify-center">
          <ArcaneButton type="button" size="sm" onClick={() => onOpenChange(false)}>
            {closeLabel}
          </ArcaneButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CharacterPicker({
  characters,
  selectedCharacterId,
  onSelect,
  selectLabel,
  emptyLabel,
}: {
  characters: Character[];
  selectedCharacterId: number | null;
  onSelect: (id: number) => void;
  selectLabel: string;
  emptyLabel: string;
}) {
  if (characters.length === 0) {
    return (
      <button
        type="button"
        disabled
        className="mt-6 flex w-full cursor-not-allowed items-center justify-between rounded-md border border-[rgba(129,149,196,0.22)] bg-[rgba(10,20,37,0.76)] px-4 py-3 text-left text-[13px] font-semibold text-[#dce7ff] opacity-75"
      >
        {emptyLabel}
        <span aria-hidden="true" className="text-[#7fa5ff]">0</span>
      </button>
    );
  }

  return (
    <div className="mt-6 rounded-md border border-[rgba(129,149,196,0.2)] bg-[rgba(10,20,37,0.64)] p-3">
      <p className="mb-3 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#7fa5ff]">{selectLabel}</p>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {characters.map((character) => {
          const selected = character.id === selectedCharacterId;
          return (
            <button
              key={character.id}
              type="button"
              onClick={() => onSelect(character.id)}
              className={`min-w-0 cursor-pointer rounded-md border px-3 py-3 text-left transition-colors ${
                selected
                  ? "border-[#4b7fff] bg-[#12306d] text-white"
                  : "border-[rgba(129,149,196,0.18)] bg-[rgba(9,19,35,0.68)] text-[#dce7ff] hover:border-[#4b7fff]/70"
              }`}
            >
              <span className="block truncate text-[13px] font-extrabold">{character.name}</span>
              <span className="mt-1 block truncate text-[11px] font-bold text-[#91a9d6]">
                {character.accountName || `#${character.accountId}`} - Lv.{character.level}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function getRewardState(reward: DailyRewardEntry, isAuthenticated: boolean, hasSelectedCharacter: boolean): DailyRewardState {
  if (reward.claimed) return "claimed";
  if (isAuthenticated && !hasSelectedCharacter) return "locked";
  if (reward.claimable || (!isAuthenticated && reward.day === 1)) return "available";
  return "locked";
}

export function DailyRewardsPageContent() {
  const t = useTranslations("dailyRewards");
  const { user } = useAuthGuard();
  const { refreshUser } = useAuth();
  const isAuthenticated = Boolean(user);
  const characters = user?.characters ?? EMPTY_CHARACTERS;
  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(null);
  const [characterWarningOpen, setCharacterWarningOpen] = useState(false);
  const activeSelectedCharacterId = selectedCharacterId;
  const hasSelectedCharacter = !isAuthenticated || Boolean(activeSelectedCharacterId);
  const { status, error: statusError, isLoading, claim, isClaiming } = useDailyRewards(isAuthenticated, activeSelectedCharacterId);
  const [claimError, setClaimError] = useState<string | null>(null);
  const [claimMessage, setClaimMessage] = useState<string | null>(null);
  const [wonReward, setWonReward] = useState<DailyRewardWonReward | null>(null);
  const displayStatus = status ?? createPreviewDailyRewardsStatus();
  const continueText = !isAuthenticated
    ? t("loginToClaim")
    : displayStatus.canClaim
      ? t("claimReady")
      : t("continueStreak");
  const systemMessage = claimError ?? (statusError ? t("claimError") : claimMessage);
  const tierLabels: Record<DailyRewardTier, string> = {
    daily: t("tierDaily"),
    weekly: t("tierWeekly"),
    monthly: t("tierMonthly"),
  };
  const rewardCards = useMemo(
    () =>
      displayStatus.rewards.map((reward) => ({
        ...reward,
        imageSrc: getRewardImageSrc(reward.day),
        filter: chestFilters[reward.day - 1],
      })),
    [displayStatus.rewards],
  );

  async function handleClaim() {
    setClaimError(null);
    setClaimMessage(null);
    setWonReward(null);

    if (!activeSelectedCharacterId) {
      setClaimError(t("noCharacterSelected"));
      setCharacterWarningOpen(true);
      return;
    }

    try {
      const result = await claim();
      if (!result.success) {
        setClaimError(result.error || t("claimError"));
        return;
      }

      await refreshUser();
      setClaimMessage(t("claimSuccess"));
      if (result.wonReward) {
        setWonReward(result.wonReward);
      }
    } catch {
      setClaimError(t("claimError"));
    }
  }

  if (!user) return <ProtectedRouteFallback />;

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
          <StreakCard
            streakLabel={t("streakLabel")}
            daysLabel={t("daysLabel")}
            continueStreak={continueText}
            streak={displayStatus.streak}
          />
        </header>

        {isAuthenticated && (
          <CharacterPicker
            characters={characters}
            selectedCharacterId={activeSelectedCharacterId}
            onSelect={(id) => {
              setSelectedCharacterId(id);
              setClaimError(null);
              setClaimMessage(null);
            }}
            selectLabel={t("selectCharacter")}
            emptyLabel={t("noCharactersAvailable")}
          />
        )}

        <div className="mt-[62px] h-px bg-[rgba(129,149,196,0.2)]" />

        <section className="mt-9">
          <h2 className="text-[20px] font-extrabold leading-none text-white">{t("trackHeading")}</h2>
          {systemMessage && (
            <div className="mt-4 rounded-md border border-[rgba(129,149,196,0.22)] bg-[rgba(10,20,37,0.76)] px-4 py-3 text-[13px] font-semibold text-[#dce7ff]">
              {systemMessage}
            </div>
          )}
          <div className="daily-rewards-grid mt-8 grid gap-x-[14px] gap-y-4">
            {rewardCards.map((reward) => (
              <RewardCard
                key={reward.day}
                dayLabel={t("day", { day: reward.day })}
                claimLabel={isClaiming ? t("claiming") : t("claimButton")}
                tierLabel={tierLabels[reward.tier]}
                state={getRewardState(reward, isAuthenticated, hasSelectedCharacter)}
                imageSrc={reward.imageSrc}
                filter={reward.filter}
                onClaim={handleClaim}
              />
            ))}
          </div>
          {isAuthenticated && isLoading && (
            <p className="mt-3 text-[12px] font-semibold text-[#94a9cf]">{t("loadingStatus")}</p>
          )}
        </section>

        <div className="mt-6">
          <ResetNotice title={t("resetTitle")} body={t("resetBody")} />
        </div>
      </section>
      <CharacterSelectionWarningDialog
        open={characterWarningOpen}
        onOpenChange={setCharacterWarningOpen}
        title={t("selectCharacter")}
        message={characters.length === 0 ? t("noCharactersAvailable") : t("noCharacterSelected")}
        actionLabel={t("selectCharacter")}
      />
      <DailyRewardWonDialog
        open={Boolean(wonReward)}
        onOpenChange={(open) => {
          if (!open) setWonReward(null);
        }}
        reward={wonReward}
        title={t("wonTodayTitle")}
        body={t("wonTodayBody")}
        closeLabel={t("wonTodayClose")}
      />
    </div>
  );
}
