import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/quests");

import { getTranslations } from "next-intl/server";
import { QuestWorkbench } from "@/features/wiki/quests/components/quest-workbench";
import { MAIN_QUEST_CHAPTERS } from "@/features/wiki/quests/quests";
import type { PageSearchParams } from "@/lib/search-params";
import { buildWikiSidebarSections } from "@/features/wiki/wiki-sidebar-sections";

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function QuestsPage({ searchParams }: { searchParams?: PageSearchParams }) {
  const t = await getTranslations("quests");
  const wikiT = await getTranslations("wiki");
  const resolvedSearchParams = await searchParams;
  const requestedChapter = Number(firstParam(resolvedSearchParams?.chapter));
  const requestedQuest = Number(firstParam(resolvedSearchParams?.quest));
  const sidebarSections = buildWikiSidebarSections(wikiT, "quests");
  const selectedChapter = MAIN_QUEST_CHAPTERS.find((chapter) => chapter.scriptId === requestedChapter)
    ?? MAIN_QUEST_CHAPTERS[0];

  return (
    <QuestWorkbench
      chapters={MAIN_QUEST_CHAPTERS}
      selectedChapter={selectedChapter}
      selectedQuestId={Number.isFinite(requestedQuest) ? requestedQuest : null}
      sidebarSections={sidebarSections}
      searchPlaceholder={wikiT("searchPlaceholder")}
      searchShortcut={wikiT("searchShortcut")}
      title={t("title")}
      subtitle={t("subtitle")}
    />
  );
}
