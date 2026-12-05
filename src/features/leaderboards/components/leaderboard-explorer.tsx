"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Clock3,
  Crosshair,
  Medal,
  Shield,
  Sparkles,
  Sword,
  Swords,
  Trophy,
  WandSparkles,
} from "lucide-react";
import { DEFAULT_RANK_STYLE, RANK_STYLES } from "@/features/leaderboards/components/rank-styles";
import type { LeaderboardEntry, LeaderboardSection } from "@/features/leaderboards/types";

const SECTION_DESCRIPTIONS: Record<string, string> = {
  level: "The highest-level characters, ordered by total experience.",
  reputation: "The most respected characters, ordered by reputation points.",
  "act4-pvp": "The strongest Act 4 fighters, ordered by their current KDA score.",
  arena: "The best arena competitors, ordered by their recorded results.",
  compliments: "The players most often commended by the community.",
  "raid-speed": "The fastest verified raid clears and the teams behind them.",
};

const SECTION_SHORT_TITLES: Record<string, string> = {
  level: "Level",
  compliments: "Commended",
  "raid-speed": "Raid Speed",
};

function SectionIcon({ sectionId, className }: { sectionId: string; className?: string }) {
  switch (sectionId) {
    case "level":
      return <BarChart3 className={className} />;
    case "reputation":
      return <Sparkles className={className} />;
    case "act4-pvp":
      return <Swords className={className} />;
    case "arena":
      return <Shield className={className} />;
    case "compliments":
      return <Medal className={className} />;
    case "raid-speed":
      return <Clock3 className={className} />;
    default:
      return <Trophy className={className} />;
  }
}

function ClassIcon({ name, className }: { name: string; className?: string }) {
  const normalizedName = name.toLowerCase();

  if (normalizedName.includes("archer")) {
    return <Crosshair className={className} />;
  }

  if (normalizedName.includes("magician") || normalizedName.includes("mage")) {
    return <WandSparkles className={className} />;
  }

  if (normalizedName.includes("sword")) {
    return <Sword className={className} />;
  }

  return <Shield className={className} />;
}

function getSectionTitle(section: LeaderboardSection) {
  return SECTION_SHORT_TITLES[section.id] ?? section.title;
}

function getSectionDescription(section: LeaderboardSection) {
  return SECTION_DESCRIPTIONS[section.id] ?? `${section.title} standings and current player positions.`;
}

function getSecondaryValue(entry: LeaderboardEntry) {
  return [entry.raidType, entry.secondaryDisplayValue].filter(Boolean).join(" / ");
}

function getPlayerDetails(entry: LeaderboardEntry) {
  if (entry.memberNames.length > 1) {
    return entry.memberNames.join(", ");
  }

  return entry.class;
}

function getTableLabels(section: LeaderboardSection) {
  switch (section.id) {
    case "level":
      return { primary: "Level", secondary: "Experience" };
    case "reputation":
      return { primary: "Reputation", secondary: "Level" };
    case "act4-pvp":
      return { primary: "KDA Score", secondary: "Performance" };
    case "arena":
      return { primary: section.metricLabel, secondary: "Level" };
    case "compliments":
      return { primary: section.metricLabel, secondary: "Level" };
    case "raid-speed":
      return { primary: "Clear Time", secondary: "Raid" };
    default:
      return { primary: section.metricLabel, secondary: "Details" };
  }
}

function getInitialSectionId(sections: LeaderboardSection[], requestedId?: string) {
  if (requestedId && sections.some((section) => section.id === requestedId)) {
    return requestedId;
  }

  return sections[0]?.id ?? "";
}

function CategoryTabs({
  sections,
  activeSectionId,
  onSelect,
  idPrefix,
}: {
  sections: LeaderboardSection[];
  activeSectionId: string;
  onSelect: (sectionId: string) => void;
  idPrefix: string;
}) {
  return (
    <div className="relative">
      <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          role="tablist"
          aria-label="Leaderboard categories"
          className="flex w-full min-w-max overflow-hidden rounded-xl border border-[rgba(103,156,228,0.35)] bg-[rgba(5,19,49,0.82)] shadow-[0_16px_38px_rgba(0,0,0,0.18)]"
        >
          {sections.map((section) => {
            const active = section.id === activeSectionId;

            return (
              <button
                key={section.id}
                id={`${idPrefix}-tab-${section.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`${idPrefix}-panel-${section.id}`}
                onClick={() => onSelect(section.id)}
                className={`group relative flex h-[76px] min-w-[150px] flex-1 flex-col items-center justify-center gap-1.5 border-r border-[rgba(103,156,228,0.22)] px-4 text-[13px] font-bold transition-colors last:border-r-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7dd3fc] sm:h-[68px] sm:flex-row sm:gap-3 sm:text-[14px] ${
                  active
                    ? "bg-[linear-gradient(180deg,rgba(76,173,237,0.16),rgba(76,173,237,0.06))] text-white"
                    : "text-[#9eb2d2] hover:bg-[rgba(107,188,243,0.07)] hover:text-white"
                }`}
              >
                <SectionIcon
                  sectionId={section.id}
                  className={`size-5 shrink-0 ${active ? "text-[#69c8ff]" : "text-[#7892ba] group-hover:text-[#9ddcff]"}`}
                />
                <span>{getSectionTitle(section)}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-5 bottom-0 h-[3px] rounded-t-full transition-colors ${active ? "bg-[#69c8ff] shadow-[0_0_14px_rgba(105,200,255,0.65)]" : "bg-transparent"}`}
                />
              </button>
            );
          })}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#020d27] to-transparent sm:hidden" />
    </div>
  );
}

const PODIUM_STYLES: Record<number, { card: string; color: string; value: string; order: string }> = {
  1: {
    card: "border-[rgba(255,204,25,0.9)] bg-[linear-gradient(180deg,rgba(255,204,25,0.09),rgba(6,21,53,0.96)_58%)] shadow-[0_22px_58px_rgba(0,0,0,0.25),0_0_36px_rgba(255,204,25,0.08)]",
    color: "text-[#ffcc19]",
    value: "border-[#ffcc19] bg-[rgba(255,204,25,0.05)] text-[#ffcc19]",
    order: "order-1 col-span-2 lg:order-2 lg:col-span-1 lg:-translate-y-3",
  },
  2: {
    card: "border-[rgba(197,215,239,0.58)] bg-[linear-gradient(180deg,rgba(197,215,239,0.07),rgba(6,21,53,0.96)_58%)]",
    color: "text-[#c5d7ef]",
    value: "border-[#7891b8] bg-[rgba(197,215,239,0.04)] text-[#b7c9e5]",
    order: "order-2 lg:order-1",
  },
  3: {
    card: "border-[rgba(222,125,67,0.68)] bg-[linear-gradient(180deg,rgba(222,125,67,0.07),rgba(6,21,53,0.96)_58%)]",
    color: "text-[#df8a52]",
    value: "border-[#c76834] bg-[rgba(222,125,67,0.04)] text-[#f09054]",
    order: "order-3 lg:order-3",
  },
};

function PodiumEmblem({ rank, className = "" }: { rank: number; className?: string }) {
  const style = PODIUM_STYLES[rank] ?? PODIUM_STYLES[3];

  return (
    <span aria-label={`Rank ${rank}`} className={`block h-[74px] w-[104px] ${style.color} ${className}`}>
      <svg viewBox="0 0 96 72" className="size-full" aria-hidden="true">
        <path d="M31 59C18 53 11 40 14 23" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M65 59C78 53 85 40 82 23" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <g fill="currentColor">
          <ellipse cx="17" cy="24" rx="4" ry="8" transform="rotate(-28 17 24)" />
          <ellipse cx="18" cy="36" rx="4" ry="8" transform="rotate(-46 18 36)" />
          <ellipse cx="24" cy="48" rx="4" ry="8" transform="rotate(-60 24 48)" />
          <ellipse cx="79" cy="24" rx="4" ry="8" transform="rotate(28 79 24)" />
          <ellipse cx="78" cy="36" rx="4" ry="8" transform="rotate(46 78 36)" />
          <ellipse cx="72" cy="48" rx="4" ry="8" transform="rotate(60 72 48)" />
          <path d="M48 9 66 20v25L48 60 30 45V20Z" />
        </g>
        <path d="M48 15 60 22v20L48 52 36 42V22Z" fill="#071735" opacity="0.9" />
        <text x="48" y="41" textAnchor="middle" fill="currentColor" fontSize="23" fontWeight="800">
          {rank}
        </text>
      </svg>
    </span>
  );
}

function PodiumCard({ entry }: { entry: LeaderboardEntry }) {
  const style = PODIUM_STYLES[entry.rank] ?? PODIUM_STYLES[3];
  const secondary = getSecondaryValue(entry);
  const details = getPlayerDetails(entry);

  return (
    <li
      className={`relative flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-xl border px-3 py-6 text-center sm:px-5 lg:min-h-[248px] ${style.card} ${style.order}`}
    >
      <PodiumEmblem rank={entry.rank} />
      <span className="mt-1 max-w-full truncate text-[19px] font-extrabold text-white sm:text-[23px]">
        {entry.characterName}
      </span>
      {details ? (
        <span className="mt-2 flex max-w-full items-center justify-center gap-2 truncate text-[12px] font-semibold text-[#a9bcda] sm:text-[14px]">
          {entry.class ? <ClassIcon name={entry.class} className="size-[17px] shrink-0 text-[#8fc9ef]" /> : null}
          <span className="truncate">{details}</span>
        </span>
      ) : null}
      <span className={`mt-4 max-w-full rounded-md border px-3 py-1.5 text-[14px] font-extrabold sm:text-[16px] ${style.value}`}>
        {entry.displayValue}
      </span>
      {secondary ? (
        <span className="mt-3 max-w-full truncate text-[11px] font-semibold text-[#8da2c2] sm:text-[13px]">
          {secondary}
        </span>
      ) : null}
    </li>
  );
}

function RankingRows({ section, entries }: { section: LeaderboardSection; entries: LeaderboardEntry[] }) {
  if (entries.length === 0) {
    return null;
  }

  const labels = getTableLabels(section);

  return (
    <div
      data-leaderboard-table
      className="overflow-hidden rounded-xl border border-[rgba(103,156,228,0.32)] bg-[rgba(5,18,47,0.9)]"
    >
      <div className="hidden grid-cols-[72px_minmax(0,1.2fr)_minmax(160px,0.8fr)_minmax(130px,0.65fr)_minmax(170px,0.85fr)] gap-4 border-b border-[rgba(136,166,236,0.16)] bg-[rgba(21,54,101,0.16)] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.1em] text-[#8ca3c8] lg:grid">
        <span>Rank</span>
        <span>Player</span>
        <span>Class</span>
        <span>{labels.primary}</span>
        <span>{labels.secondary}</span>
      </div>
      <ol className="divide-y divide-[rgba(136,166,236,0.13)]">
        {entries.map((entry) => {
          const secondary = getSecondaryValue(entry);
          const details = getPlayerDetails(entry);

          return (
            <li
              key={`${section.id}-${entry.rank}-${entry.characterName}`}
              className="grid min-w-0 grid-cols-[40px_minmax(0,1fr)_minmax(96px,auto)] items-center gap-3 px-3 py-3.5 transition-colors hover:bg-[rgba(107,188,243,0.04)] sm:grid-cols-[44px_minmax(0,1fr)_minmax(120px,auto)] sm:px-5 lg:grid-cols-[72px_minmax(0,1.2fr)_minmax(160px,0.8fr)_minmax(130px,0.65fr)_minmax(170px,0.85fr)] lg:gap-4 lg:px-6"
            >
              <span
                className={`flex size-9 items-center justify-center rounded-md border text-[12px] font-extrabold ${RANK_STYLES[entry.rank] ?? DEFAULT_RANK_STYLE}`}
              >
                {entry.rank}
              </span>

              <span className="min-w-0">
                <span className="block truncate text-[14px] font-extrabold text-white sm:text-[15px]">
                  {entry.characterName}
                </span>
                <span className="mt-1 block truncate text-[11px] font-semibold text-[#8096b8] lg:hidden">
                  {details || secondary || "-"}
                </span>
              </span>

              <span className="hidden min-w-0 items-center gap-2 text-[13px] font-semibold text-[#b8c8df] lg:flex">
                {entry.class ? <ClassIcon name={entry.class} className="size-[17px] shrink-0 text-[#8fc9ef]" /> : null}
                <span className="truncate">{details || "-"}</span>
              </span>

              <span className="hidden truncate text-[14px] font-extrabold text-[#fecc08] lg:block">
                {entry.displayValue}
              </span>

              <span className="hidden truncate text-[13px] font-semibold text-[#a6b9d6] lg:block">
                {secondary || "-"}
              </span>

              <span className="min-w-0 text-right lg:hidden">
                <span className="block truncate text-[13px] font-extrabold text-[#fecc08] sm:text-[15px]">
                  {entry.displayValue}
                </span>
                <span className="mt-1 block truncate text-[10px] font-semibold text-[#7e94b5]">
                  {secondary || labels.primary}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex min-h-[260px] items-center justify-center rounded-xl border border-[rgba(125,172,246,0.2)] bg-[rgba(5,18,47,0.88)] px-5 text-center text-[14px] font-semibold text-[#91a8ca]">
      {label}
    </div>
  );
}

export function LeaderboardExplorer({
  sections,
  initialSectionId,
  emptyLabel,
}: {
  sections: LeaderboardSection[];
  initialSectionId?: string;
  emptyLabel: string;
}) {
  const firstSectionId = getInitialSectionId(sections, initialSectionId);
  const [activeSectionId, setActiveSectionId] = useState(firstSectionId);
  const activeSection = useMemo(
    () => sections.find((section) => section.id === activeSectionId) ?? sections[0],
    [activeSectionId, sections],
  );

  const selectSection = (sectionId: string) => {
    setActiveSectionId(sectionId);

    const url = new URL(window.location.href);
    url.searchParams.set("category", sectionId);
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  };

  if (!activeSection) {
    return <EmptyState label={emptyLabel} />;
  }

  const podiumEntries = activeSection.entries.slice(0, 3);
  const remainingEntries = activeSection.entries.slice(3);

  return (
    <div>
      <CategoryTabs
        sections={sections}
        activeSectionId={activeSection.id}
        onSelect={selectSection}
        idPrefix="leaderboard"
      />

      <section
        id={`leaderboard-panel-${activeSection.id}`}
        role="tabpanel"
        aria-labelledby={`leaderboard-tab-${activeSection.id}`}
        className="mt-8"
      >
        <div className="mb-8 flex min-w-0 items-start gap-3.5">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[rgba(87,194,249,0.26)] bg-[rgba(76,173,237,0.08)] text-[#69c8ff] shadow-[inset_0_0_18px_rgba(76,173,237,0.08)]">
            <SectionIcon sectionId={activeSection.id} className="size-[22px]" />
          </span>
          <div className="min-w-0">
            <h2 className="text-[19px] font-extrabold uppercase tracking-[0.05em] text-[#69c8ff] sm:text-[21px]">
              {getSectionTitle(activeSection)}
            </h2>
            <p className="mt-1 max-w-[720px] text-[13px] font-semibold leading-6 text-[#a8bad4] sm:text-[14px]">
              {getSectionDescription(activeSection)}
            </p>
          </div>
        </div>

        {activeSection.entries.length > 0 ? (
          <>
            <ol
              data-leaderboard-podium
              className="grid grid-cols-2 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)_minmax(0,1fr)] lg:items-end lg:gap-5"
            >
              {podiumEntries.map((entry) => (
                <PodiumCard key={`${activeSection.id}-podium-${entry.rank}-${entry.characterName}`} entry={entry} />
              ))}
            </ol>
            <div className="mt-5">
              <RankingRows section={activeSection} entries={remainingEntries} />
            </div>
          </>
        ) : (
          <EmptyState label={emptyLabel} />
        )}
      </section>
    </div>
  );
}

export function LeaderboardPreviewExplorer({
  sections,
  emptyLabel,
  ctaLabel,
}: {
  sections: LeaderboardSection[];
  emptyLabel: string;
  ctaLabel: string;
}) {
  const [activeSectionId, setActiveSectionId] = useState(() => getInitialSectionId(sections));
  const activeSection = useMemo(
    () => sections.find((section) => section.id === activeSectionId) ?? sections[0],
    [activeSectionId, sections],
  );

  if (!activeSection) {
    return <EmptyState label={emptyLabel} />;
  }

  const champion = activeSection.entries[0];
  const challengers = activeSection.entries.slice(1, 5);

  return (
    <div>
      <CategoryTabs
        sections={sections}
        activeSectionId={activeSection.id}
        onSelect={setActiveSectionId}
        idPrefix="home-leaderboard"
      />

      <section
        id={`home-leaderboard-panel-${activeSection.id}`}
        role="tabpanel"
        aria-labelledby={`home-leaderboard-tab-${activeSection.id}`}
        className="mt-5 overflow-hidden rounded-xl border border-[rgba(103,156,228,0.3)] bg-[rgba(5,18,47,0.9)] shadow-[0_20px_54px_rgba(0,0,0,0.22)]"
      >
        <div className="flex flex-col gap-3 border-b border-[rgba(136,166,236,0.14)] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[rgba(76,173,237,0.1)] text-[#69c8ff]">
              <SectionIcon sectionId={activeSection.id} className="size-5" />
            </span>
            <div className="min-w-0">
              <h3 className="truncate text-[16px] font-extrabold uppercase tracking-[0.04em] text-[#69c8ff] sm:text-[18px]">
                {getSectionTitle(activeSection)}
              </h3>
              <p className="mt-0.5 truncate text-[11px] font-semibold text-[#8197ba] sm:text-[12px]">
                {getSectionDescription(activeSection)}
              </p>
            </div>
          </div>
          <Link
            href={`/leaderboard?category=${activeSection.id}`}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-[rgba(96,201,255,0.5)] bg-[rgba(76,173,237,0.11)] px-4 text-[12px] font-bold text-white transition-colors hover:bg-[rgba(76,173,237,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:self-auto"
          >
            {ctaLabel}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {champion ? (
          <div className="grid lg:grid-cols-[minmax(280px,0.78fr)_minmax(0,1.22fr)]">
            <div className="flex min-h-[270px] flex-col items-center justify-center border-b border-[rgba(136,166,236,0.14)] bg-[linear-gradient(180deg,rgba(255,204,25,0.08),rgba(4,17,45,0.62))] px-5 py-7 text-center lg:border-r lg:border-b-0">
              <PodiumEmblem rank={1} />
              <span className="mt-1 max-w-full truncate text-[23px] font-extrabold text-white">{champion.characterName}</span>
              {getPlayerDetails(champion) ? (
                <span className="mt-2 flex max-w-full items-center gap-2 truncate text-[12px] font-semibold text-[#a9bcda]">
                  {champion.class ? <ClassIcon name={champion.class} className="size-[17px] shrink-0 text-[#8fc9ef]" /> : null}
                  <span className="truncate">{getPlayerDetails(champion)}</span>
                </span>
              ) : null}
              <span className="mt-4 max-w-full rounded-md border border-[#ffcc19] bg-[rgba(255,204,25,0.05)] px-3 py-1.5 text-[17px] font-extrabold text-[#ffcc19]">
                {champion.displayValue}
              </span>
              {getSecondaryValue(champion) ? (
                <span className="mt-2 max-w-full truncate text-[11px] font-semibold text-[#8197ba]">
                  {getSecondaryValue(champion)}
                </span>
              ) : null}
            </div>

            <ol className="divide-y divide-[rgba(136,166,236,0.12)]">
              {challengers.map((entry) => (
                <li
                  key={`${activeSection.id}-preview-${entry.rank}-${entry.characterName}`}
                  className="grid min-h-[68px] grid-cols-[40px_minmax(0,1fr)_minmax(88px,auto)] items-center gap-3 px-4 py-3 sm:px-5"
                >
                  <span className={`flex size-9 items-center justify-center rounded-md border text-[12px] font-extrabold ${RANK_STYLES[entry.rank] ?? DEFAULT_RANK_STYLE}`}>
                    {entry.rank}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[14px] font-extrabold text-white">{entry.characterName}</span>
                    <span className="mt-1 block truncate text-[11px] font-semibold text-[#7e94b7]">
                      {[getPlayerDetails(entry), getSecondaryValue(entry)].filter(Boolean).join(" / ")}
                    </span>
                  </span>
                  <span className="truncate text-right text-[13px] font-extrabold text-[#fecc08] sm:text-[14px]">
                    {entry.displayValue}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <EmptyState label={emptyLabel} />
        )}
      </section>
    </div>
  );
}
