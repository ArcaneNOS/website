import Image from "next/image";
import Link from "next/link";
import { MapPin, Package, ScrollText, UserRound } from "lucide-react";
import { WikiPageHeader } from "@/components/wiki/wiki-page-header";
import { WikiSidebar, type WikiSidebarSection } from "@/components/wiki/wiki-sidebar";
import type { MainQuestChapter, MainQuestStep, QuestReward } from "@/types/quests";

function chapterGroup(scriptId: number) {
  if (scriptId <= 16) return "Mt. Krem";
  if (scriptId <= 21) return "Main story";
  if (scriptId === 22) return "Glacernon";
  return "Act 5.1";
}

function rewardTitle(reward: QuestReward) {
  if (reward.itemName) return reward.amount && reward.amount > 1 ? `${reward.itemName} x${reward.amount}` : reward.itemName;
  return reward.label || reward.type;
}

function QuestLine({ chapterId, quest, selected }: { chapterId: number; quest: MainQuestStep; selected: boolean }) {
  return (
    <article id={`quest-${quest.id}`} className={`scroll-mt-28 border-t px-1 py-6 first:border-t-0 ${selected ? "border-[color:var(--wiki-accent)] bg-[color:var(--wiki-accent-soft)] px-4" : "border-[color:var(--wiki-border-soft)]"}`}>
      <div className="grid gap-4 sm:grid-cols-[42px_minmax(0,1fr)]">
        <span className="flex size-9 items-center justify-center rounded-full border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] text-[11px] font-semibold text-[color:var(--wiki-accent)]">{quest.id}</span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-[17px] font-semibold text-[color:var(--wiki-text)]">{quest.title}</h3>
              <p className="mt-1 text-[12px] text-[color:var(--wiki-muted)]">{quest.displayMap.name} | Level {quest.minLevel}-{quest.maxLevel}</p>
            </div>
            <Link href={`?chapter=${chapterId}&quest=${quest.id}#quest-${quest.id}`} className="text-[10px] text-[color:var(--wiki-faint)] outline-2 outline-transparent hover:text-[color:var(--wiki-accent)] focus-visible:outline-[color:var(--wiki-accent)] active:text-[color:var(--wiki-text)]">#{quest.id}</Link>
          </div>
          {quest.description ? <p className="mt-3 text-[13px] leading-6 text-[color:var(--wiki-muted)]">{quest.description}</p> : null}

          <div className="mt-4 grid gap-5 lg:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase text-[color:var(--wiki-accent)]"><ScrollText size={14} /> Objective</p>
              <p className="mt-2 text-[13px] font-medium leading-6 text-[color:var(--wiki-text)]">{quest.objective.label}</p>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[color:var(--wiki-muted)]">
                {quest.objective.target ? <span>{quest.objective.target.name}</span> : null}
                {quest.objective.item ? <span>{quest.objective.item.name}</span> : null}
                {quest.objective.amount ? <span>x{quest.objective.amount}</span> : null}
              </div>
            </div>
            <div>
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase text-[color:var(--wiki-gold)]"><Package size={14} /> Rewards</p>
              <ul className="mt-2 grid gap-2">
                {quest.rewards.map((reward, index) => (
                  <li key={`${reward.rawType}-${index}`} className="flex min-w-0 items-center gap-2 text-[12px] text-[color:var(--wiki-muted)]">
                    {reward.itemIconUrl ? <Image src={reward.itemIconUrl} alt="" width={28} height={28} unoptimized className="size-7 shrink-0 object-contain [image-rendering:pixelated]" /> : <span className="size-1.5 shrink-0 rounded-full bg-[color:var(--wiki-gold)]" />}
                    <span className="break-words">{rewardTitle(reward)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function QuestWorkbench({
  chapters,
  selectedChapter,
  selectedQuestId,
  sidebarSections,
  searchPlaceholder,
  searchShortcut,
  title,
  subtitle,
}: {
  chapters: MainQuestChapter[];
  selectedChapter: MainQuestChapter;
  selectedQuestId: number | null;
  sidebarSections: WikiSidebarSection[];
  searchPlaceholder: string;
  searchShortcut: string;
  title: string;
  subtitle: string;
}) {
  const groups = ["Mt. Krem", "Main story", "Glacernon", "Act 5.1"];
  return (
    <div className="wiki-theme flex-1 overflow-x-clip bg-[color:var(--wiki-bg)] text-[color:var(--wiki-text)]">
      <section className="mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-6 px-4 pb-16 pt-20 sm:px-6 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-10 lg:pt-[103px] xl:gap-12">
        <WikiSidebar sections={sidebarSections} searchPlaceholder={searchPlaceholder} searchShortcut={searchShortcut} />
        <article className="min-w-0">
          <WikiPageHeader eyebrow="Arcane Wiki" title={title} subtitle={subtitle} subtitleMaxWidthClassName="max-w-[760px]" />

          <div className="mt-8 grid gap-8 xl:grid-cols-[220px_minmax(0,1fr)]">
            <nav aria-label="Quest chapters" className="min-w-0 xl:sticky xl:top-[102px] xl:max-h-[calc(100dvh-130px)] xl:self-start xl:overflow-y-auto xl:border-r xl:border-[color:var(--wiki-border)] xl:pr-5">
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
                {groups.map((group) => {
                  const groupChapters = chapters.filter((chapter) => chapterGroup(chapter.scriptId) === group);
                  return (
                    <section key={group}>
                      <h2 className="mb-2 text-[11px] font-bold uppercase text-[color:var(--wiki-faint)]">{group}</h2>
                      <div className="grid gap-1">
                        {groupChapters.map((chapter) => {
                          const active = chapter.scriptId === selectedChapter.scriptId;
                          return <Link key={chapter.scriptId} href={`/quests?chapter=${chapter.scriptId}`} aria-current={active ? "page" : undefined} title={chapter.title} className={`flex min-h-10 items-center justify-between gap-2 border-l-2 px-3 py-2 text-[12px] outline-2 outline-transparent focus-visible:outline-[color:var(--wiki-accent)] active:bg-[color:var(--wiki-accent-soft)] ${active ? "border-[color:var(--wiki-accent)] bg-[color:var(--wiki-accent-soft)] text-[color:var(--wiki-text)]" : "border-transparent text-[color:var(--wiki-muted)] hover:border-[color:var(--wiki-border)] hover:text-[color:var(--wiki-text)]"}`}><span className="truncate whitespace-nowrap">{chapter.title}</span><span className="shrink-0 text-[10px] text-[color:var(--wiki-faint)]">Lv. {chapter.requiredLevel}</span></Link>;
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            </nav>

            <section className="min-w-0">
              <header className="border-b border-[color:var(--wiki-border)] pb-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-[family-name:var(--font-wiki-mono)] text-[11px] text-[color:var(--wiki-accent)]">SCRIPT {selectedChapter.scriptId}</p>
                    <h2 className="mt-2 text-[24px] font-semibold text-[color:var(--wiki-text)]">{selectedChapter.title}</h2>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-[4px] border border-[color:var(--wiki-border)] px-3 py-1.5 text-[11px] font-semibold text-[color:var(--wiki-accent)]">Level {selectedChapter.requiredLevel}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-[color:var(--wiki-muted)]">
                  <span className="inline-flex items-center gap-1.5"><UserRound size={14} className="text-[color:var(--wiki-accent)]" />{selectedChapter.npc.name}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-[color:var(--wiki-accent)]" />{selectedChapter.map.name}</span>
                  <span>{selectedChapter.quests.length} quest steps</span>
                </div>
              </header>

              <div>
                {selectedChapter.quests.map((quest) => <QuestLine key={quest.id} chapterId={selectedChapter.scriptId} quest={quest} selected={selectedQuestId === quest.id} />)}
              </div>
            </section>
          </div>
        </article>
      </section>
    </div>
  );
}
