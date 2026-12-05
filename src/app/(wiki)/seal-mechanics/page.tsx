import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/seal-mechanics");

import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MapPin, Package, Skull } from "lucide-react";
import { SEAL_BOSSES, SEAL_GROUP_ORDER, type SealBossGroup, type SealBossGuide } from "@/features/wiki/data/seal-mechanics";
import { WikiBackLink } from "@/features/wiki/components/wiki-back-link";
import { WikiGroupSection } from "@/features/wiki/components/wiki-group-section";
import { WikiLiveSearchInput } from "@/features/wiki/components/wiki-live-search-input";
import { WikiNoResults } from "@/features/wiki/components/wiki-no-results";
import { WikiPageHeader } from "@/features/wiki/components/wiki-page-header";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiSectionHeading } from "@/features/wiki/components/wiki-section-heading";
import { WikiToc } from "@/features/wiki/components/wiki-toc";
import { resolveSearchQuery, type PageSearchParams } from "@/lib/search-params";

type SealBossGroupView = {
  key: SealBossGroup;
  bosses: SealBossGuide[];
};

const SEAL_BOSS_GROUPS = SEAL_GROUP_ORDER.map((key) => ({
  key,
  bosses: SEAL_BOSSES.filter((boss) => boss.group === key),
})).filter((group) => group.bosses.length > 0);

type SealMechanicsPageProps = {
  searchParams?: PageSearchParams;
};

function filterSealBossGroups(groups: SealBossGroupView[], searchQuery: string) {
  const normalizedQuery = searchQuery.toLocaleLowerCase();

  if (!normalizedQuery) {
    return groups;
  }

  return groups
    .map((group) => ({
      ...group,
      bosses: group.bosses.filter((boss) => boss.drop.name.toLocaleLowerCase().includes(normalizedQuery)),
    }))
    .filter((group) => group.bosses.length > 0);
}

function groupAnchor(group: SealBossGroup) {
  return `seal-${group}`;
}

function SealDrop({
  boss,
  labels,
}: {
  boss: SealBossGuide;
  labels: {
    dropLabel: string;
    chanceLabel: string;
    guaranteedLabel: string;
  };
}) {
  return (
    <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
      <WikiSectionHeading icon={Package} title={labels.dropLabel} />
      <div className="mt-3 flex min-w-0 gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-3">
        <div className="flex size-[50px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
          <Image
            src={boss.drop.iconUrl}
            alt={boss.drop.name}
            width={42}
            height={42}
            unoptimized
            className="size-[42px] object-contain drop-shadow-[0_7px_9px_rgba(0,0,0,0.35)]"
          />
        </div>
        <div className="min-w-0">
          <p className="whitespace-normal break-words text-[13px] font-extrabold leading-5 text-[color:var(--wiki-text)]">
            {boss.drop.name}
          </p>
          <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-[color:var(--wiki-faint)]">
            <span>x{boss.drop.quantity}</span>
            <span>
              {labels.chanceLabel}: {boss.drop.chancePercent}
            </span>
            <span>{labels.guaranteedLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SealBossCard({
  boss,
  labels,
}: {
  boss: SealBossGuide;
  labels: {
    bossLabel: string;
    mapLabel: string;
    positionLabel: string;
    killsLabel: string;
    dropLabel: string;
    chanceLabel: string;
    guaranteedLabel: string;
    mapPreviewLabel: string;
    bossDescription: (boss: SealBossGuide) => string;
  };
}) {
  return (
    <article className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_180px] xl:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-accent-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-accent)]">
              <Skull size={13} />
              {labels.bossLabel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-panel-strong)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--wiki-muted)]">
              <MapPin size={13} />
              {labels.mapLabel}: {boss.mapName}
            </span>
          </div>

          <h3 className="mt-3 whitespace-normal break-words text-[22px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
            {boss.drop.name}
          </h3>
          <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
            {labels.bossDescription(boss)}
          </p>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">{labels.killsLabel}</p>
              <p className="mt-1 text-[18px] font-extrabold text-[color:var(--wiki-text)]">{boss.spawnAfterKills}</p>
            </div>
            <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">{labels.positionLabel}</p>
              <p className="mt-1 text-[18px] font-extrabold text-[color:var(--wiki-text)]">
                X {boss.position.x}, Y {boss.position.y}
              </p>
            </div>
          </div>
        </div>

        {boss.mapPreviewUrl ? (
          <div className="overflow-hidden rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
            <Image
              src={boss.mapPreviewUrl}
              alt={`${boss.mapName} ${labels.mapPreviewLabel}`}
              width={180}
              height={140}
              unoptimized
              className="h-[118px] w-full object-contain"
            />
            <div className="border-t border-[color:var(--wiki-border-soft)] px-3 py-2 text-[11px] font-semibold text-[color:var(--wiki-faint)]">
              {boss.mapName}
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-4">
        <SealDrop
          boss={boss}
          labels={{
            dropLabel: labels.dropLabel,
            chanceLabel: labels.chanceLabel,
            guaranteedLabel: labels.guaranteedLabel,
          }}
        />
      </div>
    </article>
  );
}

export default async function SealMechanicsPage({ searchParams }: SealMechanicsPageProps) {
  const t = await getTranslations("sealMechanicsGuide");
  const wikiT = await getTranslations("wiki");
  const searchQuery = await resolveSearchQuery(searchParams);
  const visibleGroups = filterSealBossGroups(SEAL_BOSS_GROUPS, searchQuery);
  const groupLabels = {
    early: t("groups.early"),
    kertos: t("groups.kertos"),
    valakus: t("groups.valakus"),
    grenigas: t("groups.grenigas"),
  } satisfies Record<SealBossGroup, string>;
  const bossLabels = {
    bossLabel: t("bossLabel"),
    mapLabel: t("mapLabel"),
    positionLabel: t("positionLabel"),
    killsLabel: t("killsLabel"),
    dropLabel: t("dropLabel"),
    chanceLabel: t("chanceLabel"),
    guaranteedLabel: t("guaranteedLabel"),
    mapPreviewLabel: t("mapPreviewLabel"),
    bossDescription: (boss: SealBossGuide) =>
      t("bossDescription", {
        boss: boss.bossName,
        map: boss.mapName,
        count: boss.spawnAfterKills,
      }),
  };

  const tocItems = visibleGroups.map((group) => ({ label: groupLabels[group.key], href: `#${groupAnchor(group.key)}` }));

  return (
    <WikiPageShell
      activeItem="sealMechanics"
      aside={<WikiToc title={wikiT("tocTitle")} items={tocItems} />}
    >
      <WikiPageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <WikiLiveSearchInput initialValue={searchQuery} placeholder={t("searchPlaceholder")} />

      <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

      <section id="seal-bosses" className="scroll-mt-28">
        <WikiSectionHeading icon={Package} title={t("sealBossesTitle")} />
        <div className="mt-5 grid gap-8">
          {visibleGroups.length > 0 ? (
            visibleGroups.map((group) => (
              <WikiGroupSection
                key={group.key}
                anchor={groupAnchor(group.key)}
                title={groupLabels[group.key]}
                gridClassName="mt-4 grid gap-4"
              >
                {group.bosses.map((boss) => (
                  <SealBossCard key={`${boss.mapId}-${boss.drop.name}`} boss={boss} labels={bossLabels} />
                ))}
              </WikiGroupSection>
            ))
          ) : (
            <WikiNoResults message={t("noSearchResults")} />
          )}
        </div>
      </section>

      <WikiBackLink label={t("backLabel")} title={wikiT("title")} />
    </WikiPageShell>
  );
}
