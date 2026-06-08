import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ChevronRight, MapPin, Package, Skull, Sparkles } from "lucide-react";
import { SEAL_BOSSES, SEAL_GROUP_ORDER, type SealBossGroup, type SealBossGuide } from "@/data/seal-mechanics";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WikiLiveSearchInput } from "@/components/wiki/wiki-live-search-input";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { imgWheelBg } from "@/lib/assets";
import { requireServerAuth } from "@/lib/require-server-auth";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

type SealBossGroupView = {
  key: SealBossGroup;
  bosses: SealBossGuide[];
};

const SEAL_BOSS_GROUPS = SEAL_GROUP_ORDER.map((key) => ({
  key,
  bosses: SEAL_BOSSES.filter((boss) => boss.group === key),
})).filter((group) => group.bosses.length > 0);

type SealMechanicsPageProps = {
  searchParams?: Promise<{
    search?: string | string[];
  }>;
};

async function resolveSearchQuery(searchParams?: SealMechanicsPageProps["searchParams"]) {
  const resolvedSearchParams = await searchParams;
  const value = resolvedSearchParams?.search;
  const searchValue = Array.isArray(value) ? value[0] : value;

  return typeof searchValue === "string" ? searchValue.trim() : "";
}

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

function SectionHeading({ icon: Icon, title }: { icon: typeof Sparkles; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
      <Icon size={16} strokeWidth={2} />
      {title}
    </div>
  );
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
      <SectionHeading icon={Package} title={labels.dropLabel} />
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
            <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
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

function SealBossGroupSection({
  group,
  title,
  labels,
}: {
  group: SealBossGroupView;
  title: string;
  labels: Parameters<typeof SealBossCard>[0]["labels"];
}) {
  return (
    <section id={groupAnchor(group.key)} className="scroll-mt-28">
      <h2 className="text-[24px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{title}</h2>
      <div className="mt-4 grid gap-4">
        {group.bosses.map((boss) => (
          <SealBossCard key={`${boss.mapId}-${boss.drop.name}`} boss={boss} labels={labels} />
        ))}
      </div>
    </section>
  );
}

function TableOfContents({
  title,
  groups,
  labels,
}: {
  title: string;
  groups: SealBossGroupView[];
  labels: {
    groups: Record<SealBossGroup, string>;
  };
}) {
  return (
    <aside className="hidden xl:block xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-8">
      <div className="sticky top-[102px] max-h-[calc(100vh-130px)] overflow-y-auto pt-[2px]">
        <h2 className="mb-6 text-[12px] font-extrabold text-[color:var(--wiki-muted)]">{title}</h2>
        <nav className="space-y-4 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
          {groups.map((group) => (
            <a key={group.key} href={`#${groupAnchor(group.key)}`} className="block transition-colors hover:text-[color:var(--wiki-text)]">
              {labels.groups[group.key]}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}

export default async function SealMechanicsPage({ searchParams }: SealMechanicsPageProps) {
  await requireServerAuth("/seal-mechanics");

  const t = await getTranslations("sealMechanicsGuide");
  const wikiT = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(wikiT, "sealMechanics");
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

          <section id="seal-bosses" className="scroll-mt-28">
            <SectionHeading icon={Package} title={t("sealBossesTitle")} />
            <div className="mt-5 grid gap-8">
              {visibleGroups.length > 0 ? (
                visibleGroups.map((group) => (
                  <SealBossGroupSection
                    key={group.key}
                    group={group}
                    title={groupLabels[group.key]}
                    labels={bossLabels}
                  />
                ))
              ) : (
                <div className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 py-5 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
                  {t("noSearchResults")}
                </div>
              )}
            </div>
          </section>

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

        <TableOfContents
          title={wikiT("tocTitle")}
          groups={visibleGroups}
          labels={{
            groups: groupLabels,
          }}
        />
      </section>

      <Footer />
    </main>
  );
}
