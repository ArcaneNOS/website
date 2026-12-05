import { getTranslations } from "next-intl/server";
import { LeaderboardExplorer } from "@/features/leaderboards/components/leaderboard-explorer";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { getPageMetadata } from "@/lib/seo";
import { getLeaderboardOverview } from "@/features/leaderboards/leaderboard-api";
import type { LeaderboardSection } from "@/features/leaderboards/types";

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

      <section className="relative overflow-hidden bg-[#061636] pt-[104px] lg:pt-[126px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_18%,rgba(40,118,211,0.13),transparent_38%)]" />
        <div className="relative mx-auto max-w-[1280px] px-4 pb-8 sm:px-6 lg:px-8 lg:pb-10">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.24em] text-[#64d2ff] sm:text-[13px]">
            Player rankings
          </p>
          <h1 className="mt-2 text-[42px] font-extrabold leading-none text-white sm:text-[50px] lg:text-[58px]">
            {t("leaderboardTitle")}
          </h1>
          <p className="mt-3 max-w-[780px] text-[14px] font-semibold leading-6 text-[#aebfda] sm:text-[16px] sm:leading-7">
            {t("leaderboardSubtitle")}
          </p>
        </div>
      </section>

      <section className="relative bg-[radial-gradient(circle_at_50%_0%,rgba(24,78,147,0.2),transparent_38%),linear-gradient(180deg,#020d27_0%,#001030_100%)] pb-16 pt-1 lg:pb-20 lg:pt-2">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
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
