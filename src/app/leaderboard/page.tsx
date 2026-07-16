import Link from "next/link";
import { ChevronLeft, Trophy } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LeaderboardExplorer } from "@/components/leaderboard/leaderboard-explorer";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { getPageMetadata } from "@/lib/seo";
import { getLeaderboardOverview } from "@/services/leaderboard.service";
import type { LeaderboardSection } from "@/types/api";

export const metadata = getPageMetadata("/leaderboard");

type LeaderboardPageProps = {
  searchParams?: Promise<{
    category?: string | string[];
  }>;
};

export default async function LeaderboardPage({ searchParams }: LeaderboardPageProps) {
  const t = await getTranslations("ranking");
  const params = await searchParams;
  const requestedCategory = Array.isArray(params?.category) ? params.category[0] : params?.category;

  let sections: LeaderboardSection[] = [];
  try {
    const data = await getLeaderboardOverview(10);
    sections = data.sections;
  } catch {
    sections = [];
  }

  const initialSectionId = sections.some((section) => section.id === requestedCategory)
    ? requestedCategory
    : sections[0]?.id;

  return (
    <main className="min-h-screen bg-[#001030]">
      <Navbar />

      <section className="relative overflow-hidden border-b border-[rgba(132,167,248,0.16)] bg-[#061636] pt-[84px] lg:pt-[105px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_15%,rgba(61,135,217,0.12),transparent_38%)]" />
        <div className="relative mx-auto max-w-[1280px] px-4 pb-10 lg:px-8 lg:pb-12">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[rgba(123,155,236,0.26)] bg-[rgba(224,231,242,0.05)] px-4 text-[13px] font-bold text-[#d8e6ff] transition-colors hover:bg-[rgba(224,231,242,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronLeft className="size-4" />
            {t("home")}
          </Link>

          <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex max-w-[830px] items-start gap-4">
              <span className="mt-1 hidden size-12 shrink-0 items-center justify-center rounded-xl border border-[rgba(254,204,8,0.2)] bg-[rgba(254,204,8,0.09)] text-[#fecc08] sm:flex">
                <Trophy className="size-6" />
              </span>
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#7dd3fc] sm:text-[13px]">
                  {t("leaderboardEyebrow")}
                </p>
                <h1 className="mt-2 text-[38px] font-extrabold leading-[1.06] text-white sm:text-[48px] lg:text-[54px]">
                  {t("leaderboardTitle")}
                </h1>
                <p className="mt-3 max-w-[760px] text-[14px] font-semibold leading-6 text-[#aebfda] sm:text-[16px] sm:leading-7">
                  {t("leaderboardSubtitle")}
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[rgba(61,239,52,0.2)] bg-[rgba(61,239,52,0.06)] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#79e774]">
              <span className="size-2 rounded-full bg-[#3def34] shadow-[0_0_10px_rgba(61,239,52,0.55)]" />
              Live from the game server
            </span>
          </div>
        </div>
      </section>

      <section className="relative bg-[radial-gradient(circle_at_50%_0%,rgba(24,78,147,0.2),transparent_36%),linear-gradient(180deg,#020d27_0%,#001030_100%)] py-8 lg:py-12">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
          <LeaderboardExplorer
            sections={sections}
            initialSectionId={initialSectionId}
            emptyLabel={t("empty")}
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
