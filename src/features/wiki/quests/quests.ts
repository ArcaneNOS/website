import mainQuestData from "@/features/wiki/quests/data/main-quests.json";
import type { MainQuestChapter, QuestAccessSummary } from "@/features/wiki/quests/quest-types";

export const MAIN_QUEST_CHAPTERS = mainQuestData as MainQuestChapter[];

export function isQuestChapterUnlocked(
  chapter: MainQuestChapter,
  characterLevel: number | null | undefined,
): boolean {
  if (typeof characterLevel !== "number") return false;
  return characterLevel >= chapter.requiredLevel;
}

export function getQuestAccessSummary(
  chapters: MainQuestChapter[],
  characterLevel: number | null | undefined,
): QuestAccessSummary {
  const unlockedChapters: MainQuestChapter[] = [];
  const lockedChapters: MainQuestChapter[] = [];

  for (const chapter of chapters) {
    if (isQuestChapterUnlocked(chapter, characterLevel)) {
      unlockedChapters.push(chapter);
    } else {
      lockedChapters.push(chapter);
    }
  }

  return {
    unlockedChapters,
    lockedChapters,
  };
}
