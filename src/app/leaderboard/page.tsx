import Image from "next/image";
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
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { imgIcon4, imgRectangle, imgRectangle4 } from "@/lib/assets";
import { getLeaderboardOverview } from "@/services/leaderboard.service";
import type { LeaderboardEntry, LeaderboardSection } from "@/types/api";

const SECTION_ICONS = new Map([
  ["level", Trophy],
  ["reputation", Sparkles],
  ["act4-pvp", Swords],
  ["arena", Shield],
  ["compliments", Medal],
  ["raid-speed", Clock3],
]);

function getSectionIcon(sectionId: string) {
  return SECTION_ICONS.get(sectionId) ?? Trophy;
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
    <li className="grid min-w-0 grid-cols-[42px_minmax(0,1fr)] gap-3 border-b border-[rgba(136,166,236,0.14)] px-3 py-3 last:border-b-0 sm:grid-cols-[52px_minmax(0,1fr)_150px] sm:px-4">
      <div className="flex size-10 items-center justify-center rounded-md bg-[rgba(254,204,8,0.12)] text-[14px] font-extrabold text-[#fecc08]">
        {entry.rank}
      </div>

      <div className="min-w-0">
        <div className="truncate text-[15px] font-extrabold text-white">{entry.characterName}</div>
        <div className="mt-1 flex min-w-0 flex-wrap gap-x-3 gap-y-1 text-[12px] font-semibold text-[rgba(219,230,251,0.68)]">
          {entry.class ? <span>{entry.class}</span> : null}
          {entry.level > 0 ? <span>Lv. {entry.level}{entry.heroLevel > 0 ? `+${entry.heroLevel}` : ""}</span> : null}
          {secondary ? <span className="min-w-0 truncate">{secondary}</span> : null}
        </div>
        {entry.memberNames.length > 1 ? (
          <div className="mt-1 truncate text-[11px] font-semibold text-[rgba(219,230,251,0.48)]">
            {entry.memberNames.join(", ")}
          </div>
        ) : null}
      </div>

      <div className="col-span-2 flex items-center justify-between rounded-md border border-[rgba(136,166,236,0.16)] bg-[rgba(255,255,255,0.04)] px-3 py-2 sm:col-span-1 sm:block sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:text-right">
        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[rgba(219,230,251,0.52)] sm:block">
          {metricLabel}
        </span>
        <span className="text-[15px] font-extrabold text-[#fecc08] sm:mt-1 sm:block">{entry.displayValue}</span>
      </div>
    </li>
  );
}

function LeaderboardSectionCard({ section }: { section: LeaderboardSection }) {
  const Icon = getSectionIcon(section.id);

  return (
    <section className="scroll-mt-28 rounded-md border border-[rgba(132,167,248,0.24)] bg-[rgba(3,15,45,0.86)] shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
      <div className="flex min-w-0 items-center gap-3 border-b border-[rgba(136,166,236,0.16)] px-4 py-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-[rgba(156,199,255,0.1)] text-[#9cc7ff]">
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 className="truncate text-[20px] font-extrabold text-white">{section.title}</h2>
          <p className="mt-1 text-[12px] font-bold uppercase tracking-[0.12em] text-[#9cc7ff]">
            {section.metricLabel}
          </p>
        </div>
      </div>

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
        <div className="px-4 py-10 text-center text-[14px] font-semibold text-[rgba(219,230,251,0.62)]">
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

      <section className="relative overflow-hidden pt-[110px] lg:pt-[145px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(57,94,177,0.36),transparent_44%),linear-gradient(180deg,rgba(5,18,50,0.92)_0%,#001030_100%)]" />

        <div className="relative mx-auto max-w-[1280px] px-4 pb-16 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(123,155,236,0.22)] bg-[rgba(224,231,242,0.08)] px-4 py-2 text-[13px] font-semibold text-[#d8e6ff] transition-colors hover:border-[rgba(123,155,236,0.38)] hover:bg-[rgba(224,231,242,0.14)]"
          >
            <ChevronLeft className="size-4" />
            {t("home")}
          </Link>

          <div className="mt-10 max-w-[760px]">
            <div className="flex items-center gap-3">
              <Image src={imgIcon4} alt="" width={14} height={14} unoptimized />
              <span className="text-[14px] font-semibold uppercase tracking-[0.22em] text-[#9cc7ff]">
                {t("leaderboardEyebrow")}
              </span>
            </div>

            <h1 className="mt-6 text-[44px] font-bold leading-[1.02] text-white sm:text-[56px] lg:text-[74px]">
              {t("leaderboardTitle")}
            </h1>

            <div className="mt-5 h-[11px] w-[90px] overflow-hidden">
              <Image src={imgRectangle4} alt="" width={90} height={11} unoptimized />
            </div>

            <p className="mt-6 max-w-[720px] text-[17px] leading-8 text-[rgba(255,255,255,0.8)] lg:text-[19px]">
              {t("leaderboardSubtitle")}
            </p>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-cover bg-top bg-no-repeat py-14 lg:py-20"
        style={{ backgroundImage: `url(${imgRectangle})` }}
      >
        <div className="mx-auto grid max-w-[1280px] gap-5 px-4 lg:grid-cols-2 lg:px-8">
          {sections.length > 0 ? (
            sections.map((section) => (
              <LeaderboardSectionCard key={section.id} section={section} />
            ))
          ) : (
            <div className="rounded-md border border-[rgba(132,167,248,0.24)] bg-[rgba(3,15,45,0.86)] px-5 py-12 text-center text-[15px] font-semibold text-[rgba(219,230,251,0.72)] lg:col-span-2">
              {t("empty")}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
