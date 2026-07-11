import Link from "next/link";
import { ArrowRight, Sparkles, Swords, Trophy } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { RANK_STYLES, DEFAULT_RANK_STYLE } from "@/components/leaderboard/rank-styles";
import { SectionTitle } from "@/components/shared/section-title";
import { getLeaderboardOverview } from "@/services/leaderboard.service";
import type { LeaderboardEntry, LeaderboardSection } from "@/types/api";

const HOME_SECTION_IDS = new Set(["level", "reputation", "act4-pvp"]);

function SectionIcon({ sectionId, className }: { sectionId: string; className: string }) {
  if (sectionId === "reputation") {
    return <Sparkles className={className} />;
  }

  if (sectionId === "act4-pvp") {
    return <Swords className={className} />;
  }

  return <Trophy className={className} />;
}

function getSecondaryValue(entry: LeaderboardEntry) {
  if (entry.raidType) {
    return `${entry.raidType}${entry.secondaryDisplayValue ? ` - ${entry.secondaryDisplayValue}` : ""}`;
  }

  return entry.secondaryDisplayValue;
}

function LeaderboardPreview({ section }: { section: LeaderboardSection }) {
  return (
    <article className="min-w-0 overflow-hidden rounded-md border border-[rgba(132,167,248,0.24)] bg-[#071633] shadow-[0_18px_46px_rgba(0,0,0,0.2)]">
      <header className="flex items-center justify-between gap-4 border-b border-[rgba(132,167,248,0.16)] px-4 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[rgba(107,188,243,0.12)] text-[#7dd3fc]">
            <SectionIcon sectionId={section.id} className="size-[18px]" />
          </span>
          <h3 className="truncate text-[16px] font-extrabold text-white">{section.title}</h3>
        </div>
        <span className="shrink-0 text-[11px] font-bold uppercase text-[#91a8ca]">
          {section.metricLabel}
        </span>
      </header>

      {section.entries.length > 0 ? (
        <ol className="divide-y divide-[rgba(132,167,248,0.12)]">
          {section.entries.slice(0, 5).map((entry) => {
            const secondary = getSecondaryValue(entry);

            return (
              <li
                key={`${section.id}-${entry.rank}-${entry.characterName}`}
                className="grid min-h-[62px] grid-cols-[36px_minmax(0,1fr)_minmax(68px,auto)] items-center gap-3 px-4 py-2.5"
              >
                <span
                  className={`flex size-8 items-center justify-center rounded-md border text-[12px] font-extrabold ${RANK_STYLES[entry.rank] ?? DEFAULT_RANK_STYLE}`}
                >
                  {entry.rank}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-extrabold text-white">
                    {entry.characterName}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] font-semibold text-[#8fa5c6]">
                    {[entry.class, secondary].filter(Boolean).join(" - ")}
                  </span>
                </span>
                <span className="truncate text-right text-[13px] font-extrabold text-[#fecc08]">
                  {entry.displayValue}
                </span>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="flex min-h-[310px] items-center justify-center px-5 text-center text-[14px] font-semibold text-[#91a8ca]">
          No records yet.
        </div>
      )}
    </article>
  );
}

export async function RankingSection() {
  const t = await getTranslations("ranking");

  let rankings: LeaderboardEntry[] = [];
  let sections: LeaderboardSection[] = [];
  try {
    const data = await getLeaderboardOverview(5);
    sections = data.sections.filter((section) => HOME_SECTION_IDS.has(section.id));
    rankings = sections[0]?.entries ?? [];
  } catch {
    rankings = [];
    sections = [];
  }

  const visibleSections = sections.length > 0
    ? sections
    : rankings.length > 0
      ? [{
          id: "level",
          title: t("title"),
          metricLabel: t("level"),
          entries: rankings,
        }]
      : [];

  return (
    <section className="relative border-y border-[rgba(132,167,248,0.18)] bg-[#030d25] py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <SectionTitle title={t("leaderboardTitle")} />

        <div className="mx-auto mt-5 flex max-w-[760px] flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-[14px] font-semibold leading-6 text-[#a9bddb] sm:text-[15px]">
            Live competition across progression, reputation, and PvP. Every position comes directly from the game server.
          </p>
          <Link
            href="/leaderboard"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-[#6684d9] bg-[#244a9d] px-5 text-[13px] font-bold uppercase text-white transition-colors hover:bg-[#2d58b9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t("seeMore")}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {visibleSections.length > 0 ? (
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {visibleSections.map((section) => (
              <LeaderboardPreview key={section.id} section={section} />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex min-h-[240px] items-center justify-center rounded-md border border-[rgba(132,167,248,0.24)] bg-[#071633] px-5 text-center text-[14px] font-semibold text-[#91a8ca]">
            {t("empty")}
          </div>
        )}
      </div>
    </section>
  );
}
