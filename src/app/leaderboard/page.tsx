import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/leaderboard");

import Link from "next/link";
import {
  ChevronLeft,
  Clock3,
  Medal,
  Shield,
  Sparkles,
  Swords,
  Trophy,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { RANK_STYLES, DEFAULT_RANK_STYLE } from "@/components/leaderboard/rank-styles";
import { imgRectangle } from "@/lib/assets";
import { getLeaderboardOverview } from "@/services/leaderboard.service";
import type { LeaderboardEntry, LeaderboardSection } from "@/types/api";

function SectionIcon({ sectionId, className }: { sectionId: string; className: string }) {
  switch (sectionId) {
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

function LeaderboardRow({
  entry,
  metricLabel,
}: {
  entry: LeaderboardEntry;
  metricLabel: string;
}) {
  const secondary = entry.raidType
    ? `${entry.raidType}${entry.secondaryDisplayValue ? ` - ${entry.secondaryDisplayValue}` : ""}`
    : entry.secondaryDisplayValue;

  return (
    <li className="grid min-w-0 grid-cols-[40px_minmax(0,1fr)_minmax(76px,auto)] items-center gap-3 border-b border-[rgba(136,166,236,0.12)] px-4 py-3 last:border-b-0 sm:grid-cols-[44px_minmax(0,1fr)_150px]">
      <span
        className={`flex size-9 items-center justify-center rounded-md border text-[13px] font-extrabold ${RANK_STYLES[entry.rank] ?? DEFAULT_RANK_STYLE}`}
      >
        {entry.rank}
      </span>

      <div className="min-w-0">
        <div className="truncate text-[15px] font-extrabold text-white">{entry.characterName}</div>
        <div className="mt-1 flex min-w-0 gap-2 text-[11px] font-semibold text-[#91a8ca] sm:text-[12px]">
          {entry.class ? <span className="shrink-0">{entry.class}</span> : null}
          {secondary ? <span className="truncate">{secondary}</span> : null}
        </div>
        {entry.memberNames.length > 1 ? (
          <div className="mt-1 truncate text-[11px] font-semibold text-[#7085a7]">
            {entry.memberNames.join(", ")}
          </div>
        ) : null}
      </div>

      <div className="min-w-0 text-right">
        <span className="block truncate text-[10px] font-bold uppercase text-[#7085a7] sm:text-[11px]">
          {metricLabel}
        </span>
        <span className="mt-1 block truncate text-[13px] font-extrabold text-[#fecc08] sm:text-[15px]">
          {entry.displayValue}
        </span>
      </div>
    </li>
  );
}

function LeaderboardBoard({ section }: { section: LeaderboardSection }) {
  return (
    <section
      id={section.id}
      className="scroll-mt-28 overflow-hidden rounded-md border border-[rgba(132,167,248,0.24)] bg-[rgba(3,15,45,0.94)] shadow-[0_18px_50px_rgba(0,0,0,0.22)]"
    >
      <header className="flex min-w-0 items-center justify-between gap-4 border-b border-[rgba(136,166,236,0.16)] px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-[rgba(107,188,243,0.12)] text-[#7dd3fc]">
            <SectionIcon sectionId={section.id} className="size-5" />
          </span>
          <h2 className="truncate text-[18px] font-extrabold text-white sm:text-[20px]">
            {section.title}
          </h2>
        </div>
        <span className="shrink-0 text-[11px] font-bold uppercase text-[#91a8ca]">
          {section.metricLabel}
        </span>
      </header>

      {section.entries.length > 0 ? (
        <ol>
          {section.entries.map((entry) => (
            <LeaderboardRow
              key={`${section.id}-${entry.rank}-${entry.characterName}`}
              entry={entry}
              metricLabel={section.metricLabel}
            />
          ))}
        </ol>
      ) : (
        <div className="px-4 py-12 text-center text-[14px] font-semibold text-[#91a8ca]">
          No records yet.
        </div>
      )}
    </section>
  );
}

export default async function LeaderboardPage() {
  const t = await getTranslations("ranking");

  let sections: LeaderboardSection[] = [];
  try {
    const data = await getLeaderboardOverview(10);
    sections = data.sections;
  } catch {
    sections = [];
  }

  return (
    <main className="min-h-screen bg-[#001030]">
      <Navbar />

      <section className="border-b border-[rgba(132,167,248,0.18)] bg-[#061636] pt-[92px] lg:pt-[118px]">
        <div className="mx-auto max-w-[1280px] px-4 pb-12 lg:px-8 lg:pb-16">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-[rgba(123,155,236,0.28)] bg-[rgba(224,231,242,0.06)] px-4 text-[13px] font-bold text-[#d8e6ff] transition-colors hover:bg-[rgba(224,231,242,0.12)]"
          >
            <ChevronLeft className="size-4" />
            {t("home")}
          </Link>

          <div className="mt-8 flex max-w-[860px] items-start gap-4">
            <span className="mt-1 hidden size-12 shrink-0 items-center justify-center rounded-md bg-[rgba(254,204,8,0.12)] text-[#fecc08] sm:flex">
              <Trophy className="size-6" />
            </span>
            <div>
              <p className="text-[13px] font-bold uppercase text-[#7dd3fc]">
                {t("leaderboardEyebrow")}
              </p>
              <h1 className="mt-3 text-[38px] font-extrabold leading-[1.06] text-white sm:text-[48px] lg:text-[56px]">
                {t("leaderboardTitle")}
              </h1>
              <p className="mt-4 max-w-[760px] text-[15px] font-semibold leading-7 text-[#b9c9e1] sm:text-[17px]">
                {t("leaderboardSubtitle")}
              </p>
            </div>
          </div>

          {sections.length > 0 ? (
            <nav
              aria-label="Leaderboard categories"
              className="mt-9 flex gap-2 overflow-x-auto border-y border-[rgba(132,167,248,0.16)] py-3"
            >
              {sections.map((section) => {
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md px-3 text-[13px] font-bold text-[#c8d8ef] transition-colors hover:bg-[rgba(107,188,243,0.12)] hover:text-white"
                  >
                    <SectionIcon sectionId={section.id} className="size-4 text-[#7dd3fc]" />
                    {section.title}
                  </a>
                );
              })}
            </nav>
          ) : null}
        </div>
      </section>

      <section
        className="relative bg-cover bg-top bg-no-repeat py-12 lg:py-16"
        style={{ backgroundImage: `url(${imgRectangle})` }}
      >
        <div className="mx-auto grid max-w-[1280px] gap-5 px-4 lg:grid-cols-2 lg:px-8">
          {sections.length > 0 ? (
            sections.map((section) => (
              <LeaderboardBoard key={section.id} section={section} />
            ))
          ) : (
            <div className="rounded-md border border-[rgba(132,167,248,0.24)] bg-[rgba(3,15,45,0.94)] px-5 py-12 text-center text-[15px] font-semibold text-[#91a8ca] lg:col-span-2">
              {t("empty")}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
