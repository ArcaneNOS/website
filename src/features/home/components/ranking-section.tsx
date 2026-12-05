import { getTranslations } from "next-intl/server";
import { LeaderboardPreviewExplorer } from "@/features/leaderboards/components/leaderboard-explorer";
import { SectionTitle } from "@/components/shared/section-title";
import { getLeaderboardOverview } from "@/features/leaderboards/leaderboard-api";
import type { LeaderboardEntry, LeaderboardSection } from "@/features/leaderboards/types";

const HOME_SECTION_IDS = new Set(["level", "reputation", "act4-pvp"]);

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
    <section className="relative overflow-hidden border-y border-[rgba(132,167,248,0.16)] bg-[#020d27] py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(33,104,184,0.18),transparent_42%)]" />
      <div className="relative mx-auto max-w-[1280px] px-4 lg:px-8">
        <SectionTitle title={t("leaderboardTitle")} />

        <p className="mx-auto mt-5 max-w-[760px] text-center text-[14px] font-semibold leading-6 text-[#a9bddb] sm:text-[15px]">
          Choose a competition to see the players leading each category.
        </p>

        <div className="mt-9">
          {visibleSections.length > 0 ? (
            <LeaderboardPreviewExplorer
              sections={visibleSections}
              emptyLabel={t("empty")}
              ctaLabel={t("seeMore")}
            />
          ) : (
            <div className="flex min-h-[240px] items-center justify-center rounded-xl border border-[rgba(132,167,248,0.22)] bg-[rgba(5,18,47,0.9)] px-5 text-center text-[14px] font-semibold text-[#91a8ca]">
              {t("empty")}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
