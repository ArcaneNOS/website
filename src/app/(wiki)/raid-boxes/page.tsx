import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/raid-boxes");

import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ChevronRight, Dices, Package, Percent, Swords, Trophy } from "lucide-react";
import raidBoxesData from "@/features/wiki/data/raid-boxes.json";
import { WikiBackLink } from "@/features/wiki/components/wiki-back-link";
import { WikiLiveSearchInput } from "@/features/wiki/components/wiki-live-search-input";
import { WikiNoResults } from "@/features/wiki/components/wiki-no-results";
import { WikiPageHeader } from "@/features/wiki/components/wiki-page-header";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiSectionHeading } from "@/features/wiki/components/wiki-section-heading";
import { resolveSearchQuery, type PageSearchParams } from "@/lib/search-params";
import { slugify } from "@/lib/slugify";
import type { RaidBoxGuide, RaidBoxReward } from "@/features/wiki/raid-box-types";

const RAID_BOXES = raidBoxesData as RaidBoxGuide[];

type RaidBoxGroup = {
  raidName: string;
  anchor: string;
  boxes: RaidBoxGuide[];
};

const RAID_NAME_OVERRIDES = new Map<number, string>([
  [9843, "Grenigas"],
  [9839, "Kertos"],
  [9841, "Valakus"],
  [9854, "Alzanor"],
  [13718, "Alzanor"],
  [9853, "Valehir"],
  [13717, "Valehir"],
  [9880, "Baron Berios"],
  [13761, "Baron Berios"],
  [9879, "Lady Calvinas"],
  [13760, "Lady Calvinas"],
  [9878, "Lord Hatus"],
  [13759, "Lord Hatus"],
  [9877, "Lord Morcos"],
  [13758, "Lord Morcos"],
]);

const HIDDEN_RAID_BOX_VNUMS = new Set([
  9932,
  13721,
  9850,
  13714,
  9849,
  13713,
  9848,
  13712,
  9854,
  13718,
  9853,
  13717,
  9851,
  13715,
  1112,
  13720,
  9852,
  13716,
]);

function groupRaidBoxes(boxes: RaidBoxGuide[]): RaidBoxGroup[] {
  const groups = new Map<string, RaidBoxGuide[]>();

  for (const box of boxes) {
    const raidName = RAID_NAME_OVERRIDES.get(box.boxVnum) ?? box.raidName;
    const group = groups.get(raidName) ?? [];
    group.push(box);
    groups.set(raidName, group);
  }

  return [...groups.entries()]
    .map(([raidName, groupBoxes]) => ({
      raidName,
      anchor: slugify(raidName),
      boxes: groupBoxes,
    }))
    .sort((left, right) => left.raidName.localeCompare(right.raidName));
}

const RAID_BOX_CONTENT_GROUPS = groupRaidBoxes(
  RAID_BOXES.filter((box) => !HIDDEN_RAID_BOX_VNUMS.has(box.boxVnum)),
);

type RaidBoxesPageProps = {
  searchParams?: PageSearchParams;
};

function filterRaidBoxGroups(groups: RaidBoxGroup[], searchQuery: string) {
  const normalizedQuery = searchQuery.toLocaleLowerCase();

  if (!normalizedQuery) {
    return groups;
  }

  return groups
    .map((group) => {
      if (group.raidName.toLocaleLowerCase().includes(normalizedQuery)) {
        return group;
      }

      return {
        ...group,
        boxes: group.boxes.filter(
          (box) =>
            box.boxName.toLocaleLowerCase().includes(normalizedQuery) ||
            box.rewards.some((reward) =>
              reward.itemName.toLocaleLowerCase().includes(normalizedQuery),
            ),
        ),
      };
    })
    .filter((group) => group.boxes.length > 0);
}

function buildRaidBoxHref(group: RaidBoxGroup, box: RaidBoxGuide, searchQuery: string) {
  const params = new URLSearchParams({
    raid: group.anchor,
    box: String(box.boxVnum),
  });

  if (searchQuery) {
    params.set("search", searchQuery);
  }

  return `/raid-boxes?${params.toString()}`;
}

function RewardTile({
  reward,
  chanceLabel,
}: {
  reward: RaidBoxReward;
  chanceLabel: string;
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
            {chanceLabel} {reward.chancePercent}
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
    <article>
      <div className="border-y border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] py-5 sm:px-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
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
                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase text-[color:var(--wiki-accent)]">
                  <Trophy size={13} />
                  {typeLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[color:var(--wiki-muted)]">
                  <Dices size={13} />
                  {labels.rollsLabel}: {rollsValue}
                </span>
              </div>
              <h3 className="mt-3 whitespace-normal break-words text-[20px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
                {box.boxName}
              </h3>
            </div>
          </div>

          <div className="inline-flex w-fit shrink-0 items-center gap-2 text-[12px] font-extrabold text-[color:var(--wiki-accent)]">
            <Percent size={15} />
            {box.rewards.length} {labels.rewardsTitle}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <WikiSectionHeading icon={Package} title={labels.rewardsTitle} />
        <div className="mt-3 grid gap-2 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
          {box.rewards.map((reward) => (
            <RewardTile
              key={`${reward.itemVnum}-${reward.quantity}-${reward.upgrade}-${reward.minimumRandomRarity}-${reward.maximumRandomRarity}`}
              reward={reward}
              chanceLabel={labels.chanceLabel}
            />
          ))}
        </div>
      </div>
    </article>
  );
}

export default async function RaidBoxesPage({ searchParams }: RaidBoxesPageProps) {
  const t = await getTranslations("raidBoxesGuide");
  const wikiT = await getTranslations("wiki");
  const searchQuery = await resolveSearchQuery(searchParams);
  const selectedRaidSlug = await resolveSearchQuery(searchParams, "raid");
  const selectedBoxVnum = Number(await resolveSearchQuery(searchParams, "box"));
  const visibleGroups = filterRaidBoxGroups(RAID_BOX_CONTENT_GROUPS, searchQuery);
  const selectedGroup =
    visibleGroups.find((group) => group.anchor === selectedRaidSlug) ?? visibleGroups[0];
  const selectedBox =
    selectedGroup?.boxes.find((box) => box.boxVnum === selectedBoxVnum) ?? selectedGroup?.boxes[0];
  const visibleBoxCount = visibleGroups.reduce((count, group) => count + group.boxes.length, 0);
  const labels = {
    normalBox: t("normalBox"),
    legendaryBox: t("legendaryBox"),
    rewardsTitle: t("rewardsTitle"),
    chanceLabel: t("chanceLabel"),
    rollsLabel: t("rollsLabel"),
  };

  return (
    <WikiPageShell activeItem="raidBoxes">
      <WikiPageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <WikiLiveSearchInput initialValue={searchQuery} placeholder={t("searchPlaceholder")} />

      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-y border-[color:var(--wiki-border-soft)] py-4 text-[12px] font-semibold text-[color:var(--wiki-muted)]">
        <span className="inline-flex items-center gap-2">
          <Swords size={16} className="text-[color:var(--wiki-accent)]" />
          <strong className="text-[color:var(--wiki-text)]">{visibleGroups.length}</strong> {t("raidsLabel")}
        </span>
        <span className="inline-flex items-center gap-2">
          <Package size={16} className="text-[color:var(--wiki-gold)]" />
          <strong className="text-[color:var(--wiki-text)]">{visibleBoxCount}</strong> {t("boxesLabel")}
        </span>
      </div>

      {selectedGroup && selectedBox ? (
        <section className="mt-8" aria-labelledby="raid-box-browser-title">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase text-[color:var(--wiki-accent)]">
                {t("chooseRaidLabel")}
              </p>
              <h2 id="raid-box-browser-title" className="mt-1 text-[24px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
                {t("browseLabel")}
              </h2>
            </div>
            <p className="text-[12px] font-semibold text-[color:var(--wiki-muted)]">
              {selectedGroup.raidName}
            </p>
          </div>

          <div className="mt-5 grid min-w-0 gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
            <nav
              aria-label={t("chooseRaidLabel")}
              className="-mx-4 overflow-hidden border-y border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-4 py-3 sm:mx-0 sm:rounded-md sm:border lg:sticky lg:top-28 lg:p-2"
            >
              <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:max-h-[590px] lg:flex-col lg:overflow-y-auto lg:pb-0">
                {visibleGroups.map((group) => {
                  const previewBox = group.boxes[0];
                  const isActive = group.anchor === selectedGroup.anchor;

                  return (
                    <Link
                      key={group.anchor}
                      href={buildRaidBoxHref(group, previewBox, searchQuery)}
                      aria-current={isActive ? "page" : undefined}
                      className={`group flex min-w-[190px] items-center gap-3 rounded-md border px-3 py-3 text-left transition-colors lg:min-w-0 ${
                        isActive
                          ? "border-[color:var(--wiki-accent)] bg-[color:var(--wiki-accent-soft)]"
                          : "border-transparent hover:border-[color:var(--wiki-border-soft)] hover:bg-[color:var(--wiki-panel-strong)]"
                      }`}
                    >
                      <Image
                        src={previewBox.iconUrl}
                        alt=""
                        width={34}
                        height={34}
                        unoptimized
                        className="size-[34px] shrink-0 object-contain"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block whitespace-normal break-words text-[12px] font-extrabold leading-4 text-[color:var(--wiki-text)]">
                          {group.raidName}
                        </span>
                        <span className="mt-1 block text-[10px] font-semibold uppercase text-[color:var(--wiki-faint)]">
                          {t("boxCountLabel", { count: group.boxes.length })}
                        </span>
                      </span>
                      <ChevronRight
                        size={15}
                        className={`shrink-0 ${isActive ? "text-[color:var(--wiki-accent)]" : "text-[color:var(--wiki-faint)]"}`}
                      />
                    </Link>
                  );
                })}
              </div>
            </nav>

            <div className="min-w-0">
              <div className="flex flex-col gap-3 border-b border-[color:var(--wiki-border-soft)] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] font-extrabold uppercase text-[color:var(--wiki-muted)]">
                    {t("chooseBoxLabel")}
                  </p>
                  <h2 className="mt-1 text-[28px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
                    {selectedGroup.raidName}
                  </h2>
                </div>

                {selectedGroup.boxes.length > 1 ? (
                  <nav aria-label={t("chooseBoxLabel")} className="flex max-w-full gap-1 overflow-x-auto rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {selectedGroup.boxes.map((box) => {
                      const isActive = box.boxVnum === selectedBox.boxVnum;
                      return (
                        <Link
                          key={box.boxVnum}
                          href={buildRaidBoxHref(selectedGroup, box, searchQuery)}
                          aria-current={isActive ? "page" : undefined}
                          className={`shrink-0 rounded-[4px] px-3 py-2 text-[11px] font-extrabold transition-colors ${
                            isActive
                              ? "bg-[color:var(--wiki-accent)] text-[color:var(--wiki-accent-ink)]"
                              : "text-[color:var(--wiki-muted)] hover:bg-[color:var(--wiki-panel-strong)] hover:text-[color:var(--wiki-text)]"
                          }`}
                        >
                          {box.boxType === "Legendary" ? labels.legendaryBox : labels.normalBox}
                        </Link>
                      );
                    })}
                  </nav>
                ) : null}
              </div>

              <div className="mt-6">
                <RaidBoxCard box={selectedBox} labels={labels} />
              </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="mt-8">
          <WikiNoResults message={t("noSearchResults")} />
        </div>
      )}

      <WikiBackLink label={t("backLabel")} title={wikiT("title")} />
    </WikiPageShell>
  );
}
