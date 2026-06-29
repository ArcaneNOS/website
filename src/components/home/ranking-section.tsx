import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionTitle } from "@/components/shared/section-title";
import { imgRankingBoard } from "@/lib/assets";
import { getLeaderboardOverview } from "@/services/leaderboard.service";
import type { LeaderboardEntry, LeaderboardSection } from "@/types/api";

const HOME_SECTION_IDS = new Set(["level", "act4-pvp", "raid-speed"]);

function LeaderboardPreviewTable({
  section,
  mobile,
}: {
  section: LeaderboardSection;
  mobile: boolean;
}) {
  return (
    <article className="min-w-0 overflow-hidden rounded-md border border-[#263355] bg-[#09122d]">
      <div className="border-b border-[#263355] px-3 py-2">
        <h3 className={`${mobile ? "text-[14px]" : "text-[15px]"} truncate font-bold text-white`}>
          {section.title}
        </h3>
        <p className="mt-0.5 truncate text-[11px] font-semibold uppercase tracking-[0.08em] text-[#fecc08]">
          {section.metricLabel}
        </p>
      </div>

      <div className="divide-y divide-[#263355]">
        {section.entries.slice(0, mobile ? 4 : 5).map((entry) => (
          <div
            key={`${section.id}-${entry.rank}-${entry.characterName}`}
            className={`${mobile ? "grid-cols-[34px_minmax(0,1fr)_74px]" : "grid-cols-[38px_minmax(0,1fr)_92px]"} grid items-center gap-2 px-3 py-2`}
          >
            <span className="text-center text-[12px] font-bold text-[#9aa8cc]">{entry.rank}.</span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-bold text-white">{entry.characterName}</span>
              {entry.raidType ? (
                <span className="block truncate text-[11px] font-semibold text-[#9aa8cc]">{entry.raidType}</span>
              ) : entry.secondaryDisplayValue ? (
                <span className="block truncate text-[11px] font-semibold text-[#9aa8cc]">{entry.secondaryDisplayValue}</span>
              ) : null}
            </span>
            <span className="truncate text-right text-[12px] font-bold text-[#fecc08]">{entry.displayValue}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

function EmptyLeaderboard({ label }: { label: string }) {
  return (
    <div className="flex h-full min-h-[190px] items-center justify-center rounded-md border border-[#263355] bg-[#09122d] px-5 text-center text-[14px] font-semibold text-[#9aa8cc]">
      {label}
    </div>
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

  const sectionGrid = (mobile: boolean) => (
    <>
      {visibleSections.length > 0 ? (
        <div className={`${mobile ? "grid-cols-1" : "grid-cols-3"} grid gap-3`}>
          {visibleSections.map((section) => (
            <LeaderboardPreviewTable key={section.id} section={section} mobile={mobile} />
          ))}
        </div>
      ) : (
        <EmptyLeaderboard label={t("empty")} />
      )}

      <div className="mt-4 flex justify-center">
        <Link
          href="/leaderboard"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#6684d9] bg-[#244a9d] px-5 text-[13px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#2d58b9]"
        >
          {t("seeMore")}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </>
  );

  return (
    <section className="relative">
      <div className="hidden lg:block relative w-full overflow-hidden">
        <Image
          src={imgRankingBoard}
          alt=""
          width={1934}
          height={790}
          unoptimized
          className="w-full h-auto"
        />

        <div className="absolute top-[50px] left-1/2 -translate-x-1/2">
          <SectionTitle title={t("leaderboardTitle")} variant="dark" />
        </div>

        <div className="absolute inset-[16%_17%_5%_17%]">
          <div className="absolute left-[4px] top-[17px] right-[4px] bottom-[64px] overflow-hidden px-4 py-2 shadow-[0px_2px_6px_0px_rgba(13,24,54,0.3)]">
            {sectionGrid(false)}
          </div>
        </div>
      </div>

      <div className="lg:hidden py-10">
        <div className="mb-8">
          <SectionTitle title={t("leaderboardTitle")} variant="dark" />
        </div>
        <div className="mx-4 sm:mx-8 rounded-xl bg-[#09122d] p-4">
          {sectionGrid(true)}
        </div>
      </div>
    </section>
  );
}
