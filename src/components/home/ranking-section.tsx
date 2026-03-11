import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SectionTitle } from "@/components/shared/section-title";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { imgRankingBoard } from "@/lib/assets";
import { getRankings } from "@/services/ranking.service";
import type { RankingEntry } from "@/types/api";

const fallbackRankings: RankingEntry[] = [
  { rank: 1, characterName: "NewOdin", level: 90, class: "", reputation: 0, familyName: null, heroLevel: 98 },
  { rank: 2, characterName: "Odin", level: 88, class: "", reputation: 0, familyName: null, heroLevel: 34 },
  { rank: 3, characterName: "Ez", level: 84, class: "", reputation: 0, familyName: null, heroLevel: 64 },
  { rank: 4, characterName: "Kawka", level: 72, class: "", reputation: 0, familyName: null, heroLevel: 76 },
  { rank: 5, characterName: "Haruna", level: 40, class: "", reputation: 0, familyName: null, heroLevel: 45 },
  { rank: 6, characterName: "Pixel", level: 60, class: "", reputation: 0, familyName: null, heroLevel: 89 },
];

export async function RankingSection() {
  const t = await getTranslations("ranking");

  let rankings: RankingEntry[];
  try {
    const data = await getRankings("level", 6);
    rankings = data.rankings;
  } catch {
    rankings = fallbackRankings;
  }

  const rankingTable = (mobile: boolean) => (
    <Table className={`${mobile ? "text-[13px]" : "text-[14px]"} text-white`}>
      <TableHeader>
        <TableRow className="border-b border-[#4d556b] hover:bg-transparent">
          <TableHead className={`${mobile ? "h-[48px]" : "h-[66px] w-[69px]"} text-center font-bold text-white`}>{t("pos")}</TableHead>
          <TableHead className={`${mobile ? "h-[48px]" : "h-[66px] w-[285px]"} text-center font-bold text-white`}>{t("nameFamily")}</TableHead>
          <TableHead className={`${mobile ? "h-[48px]" : "h-[66px] w-[103px]"} text-center font-bold text-white`}>{t("level")}</TableHead>
          <TableHead className={`${mobile ? "h-[48px]" : "h-[66px] w-[240px]"} text-center font-bold text-white`}>{t("heroicLevel")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rankings.map((entry, index) => {
          const isEvenRank = entry.rank % 2 === 0;
          const isLast = index === rankings.length - 1;
          return (
            <TableRow
              key={entry.rank}
              className={`hover:bg-transparent ${!isLast ? "border-b border-[#4d556b]" : "border-0"}`}
            >
              <TableCell className={`${mobile ? "h-[48px]" : "h-[66px]"} text-center`}>{entry.rank}.</TableCell>
              <TableCell className={`${mobile ? "h-[48px]" : "h-[66px]"} text-center`}>{entry.characterName}</TableCell>
              <TableCell className={`${mobile ? "h-[48px]" : "h-[66px]"} text-center ${isEvenRank ? "text-[#fecc08]" : "text-white"}`}>
                {entry.level}
              </TableCell>
              <TableCell className={`${mobile ? "h-[48px]" : "h-[66px]"} text-center`}>{entry.heroLevel}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );

  return (
    <section className="relative">
      {/* Desktop: original layout with background image */}
      <div className="hidden lg:block relative w-full overflow-hidden">
        <Image
          src={imgRankingBoard}
          alt=""
          width={1934}
          height={790}
          unoptimized
          className="w-full h-auto"
        />

        {/* Title overlay */}
        <div className="absolute top-[50px] left-1/2 -translate-x-1/2">
          <SectionTitle title={t("title")} variant="dark" />
        </div>

        {/* Table */}
        <div className="absolute inset-[16%_17%_5%_17%]">
          <div className="absolute left-[4px] top-[17px] right-[4px] bottom-[90px] bg-[#09122d] overflow-hidden px-4 py-2 shadow-[0px_2px_6px_0px_rgba(13,24,54,0.3)]">
            {rankingTable(false)}
          </div>
        </div>
      </div>

      {/* Mobile: simplified flow layout */}
      <div className="lg:hidden py-10">
        <div className="mb-8">
          <SectionTitle title={t("title")} variant="dark" />
        </div>
        <div className="mx-4 sm:mx-8 bg-[#09122d] rounded-xl p-4 overflow-x-auto">
          {rankingTable(true)}
        </div>
      </div>
    </section>
  );
}
