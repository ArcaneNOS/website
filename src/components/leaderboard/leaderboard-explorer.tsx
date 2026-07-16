"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Clock3,
  Crown,
  Medal,
  Shield,
  Sparkles,
  Swords,
  Trophy,
} from "lucide-react";
import { DEFAULT_RANK_STYLE, RANK_STYLES } from "@/components/leaderboard/rank-styles";
import type { LeaderboardEntry, LeaderboardSection } from "@/types/api";

const SECTION_DESCRIPTIONS: Record<string, string> = {
  level: "The highest-level characters, ordered by total experience.",
  reputation: "The most respected characters, ordered by reputation points.",
  "act4-pvp": "The strongest Act 4 fighters, ordered by their current KDA score.",
  arena: "The best arena competitors, ordered by their recorded results.",
  compliments: "The players most often commended by the community.",
  "raid-speed": "The fastest verified raid clears and the teams behind them.",
};

const SECTION_SHORT_TITLES: Record<string, string> = {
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

function getSectionTitle(section: LeaderboardSection) {
  return SECTION_SHORT_TITLES[section.id] ?? section.title;
}

function getSectionDescription(section: LeaderboardSection) {
  return SECTION_DESCRIPTIONS[section.id] ?? `Live ${section.title.toLowerCase()} results from the game server.`;
}

function getSecondaryValue(entry: LeaderboardEntry) {
  return [entry.raidType, entry.secondaryDisplayValue].filter(Boolean).join(" · ");
}

function getPlayerDetails(entry: LeaderboardEntry) {
  if (entry.memberNames.length > 1) {
    return entry.memberNames.join(", ");
  }

  return entry.class;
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
          className="flex min-w-max gap-1.5 rounded-xl border border-[rgba(125,172,246,0.2)] bg-[rgba(5,19,49,0.84)] p-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.16)]"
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
                className={`group inline-flex h-11 min-w-[132px] items-center justify-center gap-2 rounded-lg px-4 text-[13px] font-bold transition-[background-color,color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7dd3fc] sm:min-w-[150px] ${
                  active
                    ? "bg-[rgba(76,173,237,0.16)] text-white shadow-[inset_0_0_0_1px_rgba(95,203,255,0.42)]"
                    : "text-[#9eb2d2] hover:bg-[rgba(107,188,243,0.08)] hover:text-white"
                }`}
              >
                <SectionIcon
                  sectionId={section.id}
                  className={`size-[18px] shrink-0 ${active ? "text-[#69c8ff]" : "text-[#7892ba] group-hover:text-[#9ddcff]"}`}
                />
                <span>{getSectionTitle(section)}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#020d27] to-transparent sm:hidden" />
    </div>
  );
}

const PODIUM_STYLES: Record<number, { card: string; badge: string; order: string }> = {
  1: {
    card: "border-[rgba(254,204,8,0.72)] bg-[linear-gradient(180deg,rgba(254,204,8,0.1),rgba(7,22,54,0.94)_55%)] shadow-[0_20px_52px_rgba(0,0,0,0.24),0_0_30px_rgba(254,204,8,0.08)]",
    badge: "border-[#f7d85b] bg-[#fecc08] text-[#17213d] shadow-[0_0_22px_rgba(254,204,8,0.28)]",
    order: "order-1 col-span-2 lg:order-2 lg:col-span-1 lg:-translate-y-3",
  },
  2: {
    card: "border-[rgba(200,216,239,0.45)] bg-[linear-gradient(180deg,rgba(200,216,239,0.08),rgba(7,22,54,0.94)_55%)]",
    badge: "border-[#c8d8ef] bg-[#dce8f7] text-[#26375d]",
    order: "order-2 lg:order-1",
  },
  3: {
    card: "border-[rgba(215,154,101,0.5)] bg-[linear-gradient(180deg,rgba(201,122,67,0.09),rgba(7,22,54,0.94)_55%)]",
    badge: "border-[#d79a65] bg-[#c97a43] text-white",
    order: "order-3 lg:order-3",
  },
};

function PodiumCard({ entry }: { entry: LeaderboardEntry }) {
  const style = PODIUM_STYLES[entry.rank] ?? PODIUM_STYLES[3];
  const secondary = getSecondaryValue(entry);
  const details = getPlayerDetails(entry);

  return (
    <li
      className={`relative flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-xl border px-3 py-6 text-center sm:px-5 lg:min-h-[238px] ${style.card} ${style.order}`}
    >
      <span className={`flex size-12 items-center justify-center rounded-full border text-[17px] font-extrabold ${style.badge}`}>
        {entry.rank === 1 ? <Crown className="size-5" aria-hidden="true" /> : entry.rank}
      </span>
      <span className="mt-4 max-w-full truncate text-[18px] font-extrabold text-white sm:text-[22px]">
        {entry.characterName}
      </span>
      {details ? (
        <span className="mt-2 max-w-full truncate text-[12px] font-semibold text-[#9db2d2] sm:text-[13px]">
          {details}
        </span>
      ) : null}
      <span className="mt-4 max-w-full rounded-md border border-[rgba(254,204,8,0.38)] bg-[rgba(254,204,8,0.06)] px-3 py-1.5 text-[14px] font-extrabold text-[#fecc08] sm:text-[16px]">
        {entry.displayValue}
      </span>
      {secondary ? (
        <span className="mt-3 max-w-full truncate text-[11px] font-semibold text-[#8197ba] sm:text-[12px]">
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

  return (
    <div
      data-leaderboard-table
      className="overflow-hidden rounded-xl border border-[rgba(125,172,246,0.2)] bg-[rgba(5,18,47,0.88)]"
    >
      <div className="hidden grid-cols-[64px_minmax(0,1fr)_minmax(180px,0.7fr)_minmax(150px,auto)] gap-4 border-b border-[rgba(136,166,236,0.14)] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#7087ad] lg:grid">
        <span>Rank</span>
        <span>Player</span>
        <span>Details</span>
        <span className="text-right">{section.metricLabel}</span>
      </div>
      <ol className="divide-y divide-[rgba(136,166,236,0.12)]">
        {entries.map((entry) => {
          const secondary = getSecondaryValue(entry);
          const details = getPlayerDetails(entry);

          return (
            <li
              key={`${section.id}-${entry.rank}-${entry.characterName}`}
              className="grid min-w-0 grid-cols-[40px_minmax(0,1fr)_minmax(92px,auto)] items-center gap-3 px-3 py-3.5 transition-colors hover:bg-[rgba(107,188,243,0.04)] sm:grid-cols-[44px_minmax(0,1fr)_minmax(120px,auto)] sm:px-5 lg:grid-cols-[64px_minmax(0,1fr)_minmax(180px,0.7fr)_minmax(150px,auto)] lg:gap-4"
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
                  {[details, secondary].filter(Boolean).join(" · ")}
                </span>
              </span>

              <span className="hidden min-w-0 lg:block">
                <span className="block truncate text-[13px] font-semibold text-[#b5c5dc]">{details || "—"}</span>
                {secondary ? (
                  <span className="mt-1 block truncate text-[11px] font-semibold text-[#7188ad]">{secondary}</span>
                ) : null}
              </span>

              <span className="min-w-0 text-right">
                <span className="block truncate text-[13px] font-extrabold text-[#fecc08] sm:text-[15px]">
                  {entry.displayValue}
                </span>
                <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.08em] text-[#62799f] lg:hidden">
                  {section.metricLabel}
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
        className="mt-7"
      >
        <div className="mb-7 flex items-start justify-between gap-5">
          <div className="flex min-w-0 items-start gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(87,194,249,0.24)] bg-[rgba(76,173,237,0.1)] text-[#69c8ff]">
              <SectionIcon sectionId={activeSection.id} className="size-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-[18px] font-extrabold uppercase tracking-[0.04em] text-[#7dd3fc] sm:text-[20px]">
                {getSectionTitle(activeSection)}
              </h2>
              <p className="mt-1 max-w-[720px] text-[13px] font-semibold leading-6 text-[#9eb1cf] sm:text-[14px]">
                {getSectionDescription(activeSection)}
              </p>
            </div>
          </div>
          <span className="hidden shrink-0 items-center gap-2 rounded-full border border-[rgba(61,239,52,0.22)] bg-[rgba(61,239,52,0.07)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#79e774] sm:inline-flex">
            <span className="size-2 rounded-full bg-[#3def34] shadow-[0_0_10px_rgba(61,239,52,0.55)]" />
            Live data
          </span>
        </div>

        {activeSection.entries.length > 0 ? (
          <>
            <ol
              data-leaderboard-podium
              className="grid grid-cols-2 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)_minmax(0,1fr)] lg:items-end lg:gap-4"
            >
              {podiumEntries.map((entry) => (
                <PodiumCard key={`${activeSection.id}-podium-${entry.rank}-${entry.characterName}`} entry={entry} />
              ))}
            </ol>
            <div className="mt-4">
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
        className="mt-4 overflow-hidden rounded-xl border border-[rgba(125,172,246,0.22)] bg-[rgba(5,18,47,0.9)] shadow-[0_20px_54px_rgba(0,0,0,0.22)]"
      >
        <div className="flex flex-col gap-3 border-b border-[rgba(136,166,236,0.14)] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[rgba(76,173,237,0.1)] text-[#69c8ff]">
              <SectionIcon sectionId={activeSection.id} className="size-5" />
            </span>
            <div className="min-w-0">
              <h3 className="truncate text-[16px] font-extrabold text-white sm:text-[18px]">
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
            <div className="flex min-h-[250px] flex-col items-center justify-center border-b border-[rgba(136,166,236,0.14)] bg-[linear-gradient(180deg,rgba(254,204,8,0.09),rgba(4,17,45,0.62))] px-5 py-7 text-center lg:border-r lg:border-b-0">
              <span className="flex size-12 items-center justify-center rounded-full border border-[#f7d85b] bg-[#fecc08] text-[#17213d] shadow-[0_0_22px_rgba(254,204,8,0.28)]">
                <Crown className="size-5" />
              </span>
              <span className="mt-4 max-w-full truncate text-[22px] font-extrabold text-white">{champion.characterName}</span>
              {getPlayerDetails(champion) ? (
                <span className="mt-1.5 max-w-full truncate text-[12px] font-semibold text-[#9db2d2]">
                  {getPlayerDetails(champion)}
                </span>
              ) : null}
              <span className="mt-4 max-w-full text-[17px] font-extrabold text-[#fecc08]">{champion.displayValue}</span>
              {getSecondaryValue(champion) ? (
                <span className="mt-1.5 max-w-full truncate text-[11px] font-semibold text-[#7188ad]">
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
                      {[getPlayerDetails(entry), getSecondaryValue(entry)].filter(Boolean).join(" · ")}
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
