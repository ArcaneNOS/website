import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Dices, Package, Percent, Trophy } from "lucide-react";
import raidBoxesData from "@/data/raid-boxes.json";
import { WikiBackLink } from "@/components/wiki/wiki-back-link";
import { WikiGroupSection } from "@/components/wiki/wiki-group-section";
import { WikiLiveSearchInput } from "@/components/wiki/wiki-live-search-input";
import { WikiNoResults } from "@/components/wiki/wiki-no-results";
import { WikiPageHeader } from "@/components/wiki/wiki-page-header";
import { WikiPageShell } from "@/components/wiki/wiki-page-shell";
import { WikiSectionHeading } from "@/components/wiki/wiki-section-heading";
import { WikiToc } from "@/components/wiki/wiki-toc";
import { requireServerAuth } from "@/lib/require-server-auth";
import { resolveSearchQuery, type PageSearchParams } from "@/lib/search-params";
import { slugify } from "@/lib/slugify";
import type { RaidBoxGuide, RaidBoxReward } from "@/types/raid-boxes";

const RAID_BOXES = raidBoxesData as RaidBoxGuide[];

type RaidBoxGroup = {
  raidName: string;
  anchor: string;
  boxes: RaidBoxGuide[];
};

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
  searchParams?: PageSearchParams;
};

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
          <span className="shrink-0 rounded-md bg-[color:var(--wiki-accent-soft)] px-2 py-1 text-[11px] font-extrabold text-[color:var(--wiki-accent)]">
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
              <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-accent-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-accent)]">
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

        <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2 text-[12px] font-extrabold text-[color:var(--wiki-accent)]">
          <Percent size={15} />
          {box.rewards.length} {labels.rewardsTitle}
        </div>
      </div>

      <div className="mt-5 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
        <WikiSectionHeading icon={Package} title={labels.rewardsTitle} />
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

export default async function RaidBoxesPage({ searchParams }: RaidBoxesPageProps) {
  await requireServerAuth("/raid-boxes");

  const t = await getTranslations("raidBoxesGuide");
  const wikiT = await getTranslations("wiki");
  const searchQuery = await resolveSearchQuery(searchParams);
  const visibleGroups = filterRaidBoxGroups(RAID_BOX_CONTENT_GROUPS, searchQuery);
  const labels = {
    normalBox: t("normalBox"),
    legendaryBox: t("legendaryBox"),
    rewardsTitle: t("rewardsTitle"),
    chanceLabel: t("chanceLabel"),
    rollsLabel: t("rollsLabel"),
  };

  const tocItems = visibleGroups.map((group) => ({ label: group.raidName, href: `#${group.anchor}` }));

  return (
    <WikiPageShell
      activeItem="raidBoxes"
      aside={<WikiToc title={wikiT("tocTitle")} items={tocItems} />}
    >
      <WikiPageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <WikiLiveSearchInput initialValue={searchQuery} placeholder={t("searchPlaceholder")} />

      <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

      <div className="grid gap-8">
        {visibleGroups.length > 0 ? (
          visibleGroups.map((group) => (
            <WikiGroupSection key={group.anchor} anchor={group.anchor} title={group.raidName}>
              {group.boxes.map((box) => (
                <RaidBoxCard key={box.boxVnum} box={box} labels={labels} />
              ))}
            </WikiGroupSection>
          ))
        ) : (
          <WikiNoResults message={t("noSearchResults")} />
        )}
      </div>

      <WikiBackLink label={t("backLabel")} title={wikiT("title")} />
    </WikiPageShell>
  );
}
