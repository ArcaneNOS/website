import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ChevronRight, Dices, Package, Percent, Trophy } from "lucide-react";
import raidBoxesData from "@/data/raid-boxes.json";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WikiLiveSearchInput } from "@/components/wiki/wiki-live-search-input";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { imgWheelBg } from "@/lib/assets";
import { requireServerAuth } from "@/lib/require-server-auth";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";
import type { RaidBoxGuide, RaidBoxReward } from "@/types/raid-boxes";

const RAID_BOXES = raidBoxesData as RaidBoxGuide[];

type RaidBoxGroup = {
  raidName: string;
  anchor: string;
  boxes: RaidBoxGuide[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function groupRaidBoxes(boxes: RaidBoxGuide[]): RaidBoxGroup[] {
  const groups = new Map<string, RaidBoxGuide[]>();

  for (const box of boxes) {
    const group = groups.get(box.raidName) ?? [];
    group.push(box);
    groups.set(box.raidName, group);
  }

  return [...groups.entries()].map(([raidName, groupBoxes]) => ({
    raidName,
    anchor: slugify(raidName),
    boxes: groupBoxes,
  }));
}

const RAID_BOX_GROUPS = groupRaidBoxes(RAID_BOXES);
const HIDDEN_RAID_BOX_LABELS = new Set([
  "Arma",
  "Belial",
  "Carno",
  "Kirollas",
  "Legendary Raid Box of Ice Dragon Alzanor",
  "Legendary Raid Box of Zombie Dragon Valehir",
  "Overlord Paimon",
  "Pollutus",
  "Revenant Paimon",
  "Simple Raid Box of Valehir",
]);
const RAID_BOX_CONTENT_GROUPS = RAID_BOX_GROUPS.filter((group) => !HIDDEN_RAID_BOX_LABELS.has(group.raidName));

type RaidBoxesPageProps = {
  searchParams?: Promise<{
    search?: string | string[];
  }>;
};

async function resolveSearchQuery(searchParams?: RaidBoxesPageProps["searchParams"]) {
  const resolvedSearchParams = await searchParams;
  const value = resolvedSearchParams?.search;
  const searchValue = Array.isArray(value) ? value[0] : value;

  return typeof searchValue === "string" ? searchValue.trim() : "";
}

function filterRaidBoxGroups(groups: RaidBoxGroup[], searchQuery: string) {
  const normalizedQuery = searchQuery.toLocaleLowerCase();

  if (!normalizedQuery) {
    return groups;
  }

  return groups
    .map((group) => ({
      ...group,
      boxes: group.boxes.filter((box) => box.boxName.toLocaleLowerCase().includes(normalizedQuery)),
    }))
    .filter((group) => group.boxes.length > 0);
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
      <Package size={16} strokeWidth={2} />
      {title}
    </div>
  );
}

function RewardTile({
  reward,
  labels,
}: {
  reward: RaidBoxReward;
  labels: {
    chanceLabel: string;
  };
}) {
  const amountLabel = reward.quantity > 1 ? `x${reward.quantity}` : "x1";
  const upgradeLabel = reward.upgrade > 0 ? `+${reward.upgrade}` : null;

  return (
    <div className="flex min-h-[82px] min-w-0 gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-3">
      <div className="flex size-[46px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
        <Image
          src={reward.iconUrl}
          alt={reward.itemName}
          width={40}
          height={40}
          unoptimized
          className="size-10 object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)]"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="min-w-0 flex-1 whitespace-normal break-words text-[12px] font-extrabold leading-4 text-[color:var(--wiki-text)]">
            {reward.itemName}
          </p>
          <span className="shrink-0 rounded-md bg-[color:var(--wiki-purple-soft)] px-2 py-1 text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
            {reward.chancePercent}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-[color:var(--wiki-faint)]">
          <span>{amountLabel}</span>
          {upgradeLabel ? <span>{upgradeLabel}</span> : null}
          {reward.randomRarity ? (
            <span>
              R{reward.minimumRandomRarity}-{reward.maximumRandomRarity}
            </span>
          ) : null}
        </div>

        <p className="mt-1 text-[11px] font-semibold leading-4 text-[color:var(--wiki-faint)]">
          {labels.chanceLabel}: {reward.chancePercent}
        </p>
      </div>
    </div>
  );
}

function RaidBoxCard({
  box,
  labels,
}: {
  box: RaidBoxGuide;
  labels: {
    normalBox: string;
    legendaryBox: string;
    rewardsTitle: string;
    chanceLabel: string;
    rollsLabel: string;
  };
}) {
  const typeLabel = box.boxType === "Legendary" ? labels.legendaryBox : labels.normalBox;
  const rollsValue = box.minRewards === box.maxRewards ? `${box.minRewards}` : `${box.minRewards}-${box.maxRewards}`;

  return (
    <article className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 gap-4">
          <div className="flex size-[68px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
            <Image
              src={box.iconUrl}
              alt={box.boxName}
              width={52}
              height={52}
              unoptimized
              className="size-[52px] object-contain drop-shadow-[0_8px_10px_rgba(0,0,0,0.35)]"
            />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
                <Trophy size={13} />
                {typeLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-panel-strong)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--wiki-muted)]">
                <Dices size={13} />
                {labels.rollsLabel}: {rollsValue}
              </span>
            </div>
            <h3 className="mt-3 whitespace-normal break-words text-[20px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
              {box.boxName}
            </h3>
          </div>
        </div>

        <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2 text-[12px] font-extrabold text-[color:var(--wiki-purple)]">
          <Percent size={15} />
          {box.rewards.length} {labels.rewardsTitle}
        </div>
      </div>

      <div className="mt-5 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
        <SectionHeading title={labels.rewardsTitle} />
        <div className="mt-3 grid gap-2 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
          {box.rewards.map((reward) => (
            <RewardTile
              key={`${reward.itemVnum}-${reward.quantity}-${reward.upgrade}-${reward.minimumRandomRarity}-${reward.maximumRandomRarity}`}
              reward={reward}
              labels={{
                chanceLabel: labels.chanceLabel,
              }}
            />
          ))}
        </div>
      </div>
    </article>
  );
}

function RaidGroup({
  group,
  labels,
}: {
  group: RaidBoxGroup;
  labels: {
    normalBox: string;
    legendaryBox: string;
    rewardsTitle: string;
    chanceLabel: string;
    rollsLabel: string;
  };
}) {
  return (
    <section id={group.anchor} className="scroll-mt-28">
      <h2 className="text-[24px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{group.raidName}</h2>
      <div className="mt-4 grid gap-5">
        {group.boxes.map((box) => (
          <RaidBoxCard key={box.boxVnum} box={box} labels={labels} />
        ))}
      </div>
    </section>
  );
}

function TableOfContents({ title, groups }: { title: string; groups: RaidBoxGroup[] }) {
  return (
    <aside className="hidden xl:block xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-8">
      <div className="sticky top-[102px] max-h-[calc(100vh-130px)] overflow-y-auto pt-[2px]">
        <h2 className="mb-6 text-[12px] font-extrabold text-[color:var(--wiki-muted)]">{title}</h2>
        <nav className="space-y-4 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
          {groups.map((group) => (
            <a key={group.anchor} href={`#${group.anchor}`} className="block transition-colors hover:text-[color:var(--wiki-text)]">
              {group.raidName}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}

export default async function RaidBoxesPage({ searchParams }: RaidBoxesPageProps) {
  await requireServerAuth("/raid-boxes");

  const t = await getTranslations("raidBoxesGuide");
  const wikiT = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(wikiT, "raidBoxes");
  const searchQuery = await resolveSearchQuery(searchParams);
  const visibleGroups = filterRaidBoxGroups(RAID_BOX_CONTENT_GROUPS, searchQuery);
  const labels = {
    normalBox: t("normalBox"),
    legendaryBox: t("legendaryBox"),
    rewardsTitle: t("rewardsTitle"),
    chanceLabel: t("chanceLabel"),
    rollsLabel: t("rollsLabel"),
  };

  return (
    <main
      className="min-h-screen overflow-x-clip bg-[#001030] bg-cover bg-top bg-no-repeat text-[color:var(--wiki-text)]"
      style={{ backgroundImage: `url(${imgWheelBg})` }}
    >
      <Navbar />

      <section className="mx-auto grid w-full max-w-[1396px] grid-cols-1 gap-6 px-4 pb-10 pt-20 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-10 lg:pb-[48px] lg:pt-[103px] xl:grid-cols-[260px_minmax(0,860px)_220px] xl:gap-12">
        <WikiSidebar
          sections={sidebarSections}
          searchPlaceholder={wikiT("searchPlaceholder")}
          searchShortcut={wikiT("searchShortcut")}
          changelogTitle={wikiT("changelog.title")}
          changelogSubtitle={wikiT("changelog.subtitle")}
        />

        <article className="min-w-0">
          <header>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--wiki-purple)]">
              {t("eyebrow")}
            </p>
            <h1 className="mt-3 text-[34px] font-extrabold leading-tight text-[color:var(--wiki-text)] sm:text-[42px]">
              {t("title")}
            </h1>
            <p className="mt-3 max-w-[650px] text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              {t("subtitle")}
            </p>
          </header>

          <WikiLiveSearchInput initialValue={searchQuery} placeholder={t("searchPlaceholder")} />

          <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

          <div className="grid gap-8">
            {visibleGroups.length > 0 ? (
              visibleGroups.map((group) => (
                <RaidGroup key={group.anchor} group={group} labels={labels} />
              ))
            ) : (
              <div className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 py-5 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
                {t("noSearchResults")}
              </div>
            )}
          </div>

          <a
            href="/wiki"
            className="mt-6 flex min-h-[64px] items-center justify-between gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-5 transition-colors hover:border-[color:var(--wiki-purple)]"
          >
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold text-[color:var(--wiki-muted)]">{t("backLabel")}</span>
              <span className="block text-[15px] font-extrabold text-[color:var(--wiki-text)]">{wikiT("title")}</span>
            </span>
            <ChevronRight size={18} strokeWidth={1.9} className="shrink-0 text-[color:var(--wiki-muted)]" />
          </a>
        </article>

        <TableOfContents title={wikiT("tocTitle")} groups={visibleGroups} />
      </section>

      <Footer />
    </main>
  );
}
