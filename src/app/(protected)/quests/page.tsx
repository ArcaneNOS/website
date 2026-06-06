"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Award, CheckCircle2, Lock, MapPin, Package, ScrollText, Sparkles, Star, TrendingUp, UserRound, type LucideIcon } from "lucide-react";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { imgWheelBg } from "@/lib/assets";
import { getQuestAccessSummary, MAIN_QUEST_CHAPTERS } from "@/lib/quests";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";
import type { Character } from "@/types/api";
import type { MainQuestChapter, MainQuestStep, QuestMap, QuestReward } from "@/types/quests";

const EMPTY_REWARDS: QuestReward[] = [];

function getRewardDisplayTitle(reward: QuestReward, unknownReward: string) {
  if (reward.itemName && reward.itemVnum != null) {
    return reward.amount && reward.amount > 1 ? `${reward.itemName} x${reward.amount}` : reward.itemName;
  }

  return reward.label || reward.itemName || unknownReward;
}

function getRewardDisplaySubtitle(reward: QuestReward) {
  return reward.detail || reward.type;
}

function getRewardFallbackIcon(reward: QuestReward): LucideIcon {
  switch (reward.rawType) {
    case 3:
    case 4:
    case 11:
      return Star;
    case 5:
    case 12:
    case 15:
      return Sparkles;
    case 9:
      return Award;
    case 17:
    case 18:
      return TrendingUp;
    default:
      return Package;
  }
}

function getQuestTitleWithMap(quest: MainQuestStep) {
  const mapName = quest.displayMap.name.trim();
  if (!mapName || mapName === "Unknown map") return quest.title;

  return `${quest.title} (${mapName})`;
}

function NpcPortrait({ chapter, unknownLabel }: { chapter: MainQuestChapter; unknownLabel: string }) {
  const npcName = chapter.npc.name || unknownLabel;
  const initials = npcName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  if (chapter.npc.imageUrl) {
    return (
      <div className="relative flex size-[72px] shrink-0 items-end justify-center overflow-hidden rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)]">
        <Image
          src={chapter.npc.imageUrl}
          alt={npcName}
          width={96}
          height={112}
          unoptimized
          className="absolute bottom-1 h-[64px] w-auto max-w-[58px] object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)]"
        />
      </div>
    );
  }

  return (
    <div className="flex size-[72px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] text-[22px] font-extrabold text-[color:var(--wiki-purple)]">
      {initials || "?"}
    </div>
  );
}

function QuestCharacterPicker({
  characters,
  selectedId,
  onSelect,
}: {
  characters: Character[];
  selectedId: number | null;
  onSelect: (characterId: number) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
      {characters.map((character) => {
        const selected = character.id === selectedId;

        return (
          <button
            key={character.id}
            type="button"
            onClick={() => onSelect(character.id)}
            className={`min-w-0 rounded-md border px-4 py-3 text-left transition-colors ${
              selected
                ? "border-[color:var(--wiki-purple)] bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-text)]"
                : "border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] text-[color:var(--wiki-muted)] hover:border-[color:var(--wiki-purple)] hover:bg-[color:var(--wiki-panel-strong)]"
            }`}
          >
            <span className="flex min-w-0 items-center justify-between gap-3">
              <span className="min-w-0">
                <span className="block truncate text-[14px] font-extrabold">{character.name}</span>
                <span className="mt-1 block truncate text-[12px] font-semibold text-[color:var(--wiki-faint)]">
                  {character.accountName || `#${character.accountId}`}
                </span>
              </span>
              <span className="shrink-0 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-2.5 py-1 text-[12px] font-extrabold text-[color:var(--wiki-purple)]">
                Lv. {character.level}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function RewardList({ rewards, unknownReward }: { rewards: QuestReward[]; unknownReward: string }) {
  const safeRewards = rewards.length > 0 ? rewards : EMPTY_REWARDS;

  return (
    <div className="mt-3 grid gap-2 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
      {safeRewards.map((reward, index) => {
        const displayTitle = getRewardDisplayTitle(reward, unknownReward);
        const displaySubtitle = getRewardDisplaySubtitle(reward);
        const FallbackIcon = getRewardFallbackIcon(reward);

        return (
          <div
            key={`${reward.rawType}-${reward.label}-${index}`}
            className="flex min-h-[64px] min-w-0 items-start gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-2"
          >
            {reward.itemIconUrl ? (
              <Image
                src={reward.itemIconUrl}
                alt={reward.itemName ?? unknownReward}
                width={38}
                height={38}
                unoptimized
                className="size-[38px] shrink-0 object-contain"
              />
            ) : (
              <div className="flex size-[38px] shrink-0 items-center justify-center rounded-md bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)]">
                <FallbackIcon size={18} />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p title={displayTitle} className="whitespace-normal break-words text-[12px] font-extrabold leading-4 text-[color:var(--wiki-text)]">
                {displayTitle}
              </p>
              <p title={displaySubtitle} className="mt-1 whitespace-normal break-words text-[11px] font-semibold leading-4 text-[color:var(--wiki-faint)]">
                {displaySubtitle}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MapPreview({ displayMap }: { displayMap: QuestMap }) {
  if (!displayMap.previewUrl) return null;

  return (
    <div className="mt-4 w-full max-w-[180px] overflow-hidden rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)]">
      <Image
        src={displayMap.previewUrl}
        alt={displayMap.name}
        width={180}
        height={112}
        unoptimized
        className="h-auto max-h-[112px] w-full object-contain"
      />
    </div>
  );
}

function QuestStepCard({
  quest,
  labels,
}: {
  quest: MainQuestStep;
  labels: {
    objectives: string;
    rewards: string;
    unknownReward: string;
  };
}) {
  return (
    <article className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[color:var(--wiki-purple)]">
            #{quest.id}
          </p>
          <h3 className="mt-1 text-[16px] font-extrabold leading-snug text-[color:var(--wiki-text)]">
            {getQuestTitleWithMap(quest)}
          </h3>
          <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
            {quest.description}
          </p>
        </div>
        <div className="shrink-0 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] px-3 py-2 text-[12px] font-extrabold text-[color:var(--wiki-purple)]">
          Lv. {quest.minLevel}-{quest.maxLevel}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="min-w-0 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
            <ScrollText size={15} />
            {labels.objectives}
          </div>
          <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-text)]">
            {quest.objective.label}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-bold text-[color:var(--wiki-purple)]">
              {quest.objective.type}
            </span>
            {quest.objective.amount && (
              <span className="rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-bold text-[color:var(--wiki-purple)]">
                x{quest.objective.amount}
              </span>
            )}
            {quest.objective.target && (
              <span className="rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-bold text-[color:var(--wiki-purple)]">
                {quest.objective.target.name}
              </span>
            )}
            {quest.objective.item && (
              <span className="rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-bold text-[color:var(--wiki-purple)]">
                {quest.objective.item.name}
              </span>
            )}
            {quest.objective.map && (
              <span className="rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-bold text-[color:var(--wiki-purple)]">
                {quest.objective.map.name}
              </span>
            )}
          </div>
          <MapPreview displayMap={quest.displayMap} />
        </div>

        <div className="min-w-0 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
            <Package size={15} />
            {labels.rewards}
          </div>
          <RewardList rewards={quest.rewards} unknownReward={labels.unknownReward} />
        </div>
      </div>
    </article>
  );
}

function QuestChapterCard({
  chapter,
  labels,
}: {
  chapter: MainQuestChapter;
  labels: {
    npc: string;
    map: string;
    objectives: string;
    rewards: string;
    unknownNpc: string;
    unknownReward: string;
  };
}) {
  return (
    <section className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <NpcPortrait chapter={chapter} unknownLabel={labels.unknownNpc} />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[color:var(--wiki-purple)]">
              Script {chapter.scriptId}
            </p>
            <h2 className="mt-1 text-[20px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
              {chapter.title}
            </h2>
            <div className="mt-2 flex flex-wrap gap-2 text-[12px] font-semibold text-[color:var(--wiki-muted)]">
              <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-panel-strong)] px-2.5 py-1">
                <UserRound size={13} />
                {labels.npc}: {chapter.npc.name}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-panel-strong)] px-2.5 py-1">
                <MapPin size={13} />
                {labels.map}: {chapter.map.name}
              </span>
            </div>
          </div>
        </div>
        <div className="shrink-0 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] px-4 py-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[color:var(--wiki-faint)]">Required</p>
          <p className="mt-1 text-[22px] font-extrabold leading-none text-[color:var(--wiki-text)]">
            Lv. {chapter.requiredLevel}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4">
        {chapter.quests.map((quest) => (
          <QuestStepCard
            key={quest.id}
            quest={quest}
            labels={{
              objectives: labels.objectives,
              rewards: labels.rewards,
              unknownReward: labels.unknownReward,
            }}
          />
        ))}
      </div>
    </section>
  );
}

function LockedChapterCard({
  chapter,
  lockedQuest,
  lockedDescription,
  requiredLevel,
}: {
  chapter: MainQuestChapter;
  lockedQuest: string;
  lockedDescription: string;
  requiredLevel: string;
}) {
  return (
    <article className="flex min-h-[124px] items-center gap-4 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-4 opacity-80">
      <div className="flex size-[52px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] text-[color:var(--wiki-faint)]">
        <Lock size={24} />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[color:var(--wiki-faint)]">
          Script {chapter.scriptId}
        </p>
        <h3 className="mt-1 text-[16px] font-extrabold text-[color:var(--wiki-text)]">{lockedQuest}</h3>
        <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">{lockedDescription}</p>
        <p className="mt-1 text-[12px] font-extrabold text-[color:var(--wiki-purple)]">
          {requiredLevel}: Lv. {chapter.requiredLevel}
        </p>
      </div>
    </article>
  );
}

export default function QuestsPage() {
  const t = useTranslations("quests");
  const wikiT = useTranslations("wiki");
  const { user } = useAuthGuard();
  const characters = user?.characters ?? [];
  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(null);
  const selectedCharacter = characters.find((character) => character.id === selectedCharacterId) ?? characters[0] ?? null;
  const sidebarSections = buildWikiSidebarSections(wikiT, "quests");

  const { unlockedChapters, lockedChapters } = useMemo(
    () => getQuestAccessSummary(MAIN_QUEST_CHAPTERS, selectedCharacter?.level),
    [selectedCharacter?.level],
  );

  if (!user) return <ProtectedRouteFallback />;

  return (
    <div
      className="flex-1 overflow-x-clip bg-[#001030] bg-cover bg-top bg-no-repeat text-[color:var(--wiki-text)]"
      style={{ backgroundImage: `url(${imgWheelBg})` }}
    >
      <section className="mx-auto grid w-full max-w-[1396px] grid-cols-1 gap-6 px-4 pb-16 pt-20 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-10 lg:pt-[103px] xl:gap-12">
        <WikiSidebar
          sections={sidebarSections}
          searchPlaceholder={wikiT("searchPlaceholder")}
          searchShortcut={wikiT("searchShortcut")}
          changelogTitle={wikiT("changelog.title")}
          changelogSubtitle={wikiT("changelog.subtitle")}
        />

        <article className="min-w-0">
        <header>
          <div className="min-w-0">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--wiki-purple)]">
              Arcane Wiki
            </p>
            <h1 className="mt-3 text-[34px] font-extrabold leading-tight text-[color:var(--wiki-text)] sm:text-[42px]">
              {t("title")}
            </h1>
            <p className="mt-3 max-w-[620px] text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              {t("subtitle")}
            </p>
          </div>
        </header>

        <section className="mt-8 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
          <p className="mb-3 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--wiki-purple)]">
            {t("selectCharacter")}
          </p>
          {characters.length > 0 ? (
            <QuestCharacterPicker
              characters={characters}
              selectedId={selectedCharacter?.id ?? null}
              onSelect={setSelectedCharacterId}
            />
          ) : (
            <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-4 py-3 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
              {t("noCharacters")}
            </div>
          )}
        </section>

        <div className="my-10 h-px bg-[color:var(--wiki-border-soft)]" />

        {lockedChapters.length > 0 ? (
          <div className="mb-6 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 py-3 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
            {t("lockedNotice")}
          </div>
        ) : (
          <div className="mb-6 flex items-center gap-2 rounded-md border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-[13px] font-semibold text-emerald-100">
            <CheckCircle2 size={17} />
            {t("allUnlocked")}
          </div>
        )}

        <section>
          <h2 className="text-[24px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{t("mainLine")}</h2>

          {unlockedChapters.length === 0 && (
            <p className="mt-4 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 py-3 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
              {t("noUnlocked")}
            </p>
          )}

          <div className="mt-6 grid gap-6">
            {unlockedChapters.map((chapter) => (
              <QuestChapterCard
                key={chapter.scriptId}
                chapter={chapter}
                labels={{
                  npc: t("npc"),
                  map: t("map"),
                  objectives: t("objectives"),
                    rewards: t("rewards"),
                    unknownNpc: t("unknownNpc"),
                    unknownReward: t("unknownReward"),
                  }}
                />
              ))}
          </div>

          {lockedChapters.length > 0 && (
            <div className="mt-8 grid gap-3 lg:grid-cols-2">
              {lockedChapters.map((chapter) => (
                <LockedChapterCard
                  key={chapter.scriptId}
                  chapter={chapter}
                  lockedQuest={t("lockedQuest")}
                  lockedDescription={t("lockedDescription", { level: chapter.requiredLevel })}
                  requiredLevel={t("requiredLevel")}
                />
              ))}
            </div>
          )}
        </section>
        </article>
      </section>
    </div>
  );
}
