import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/accessories");

import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Gem, Package, ShieldCheck, Sparkles, Swords } from "lucide-react";
import { WikiBackLink } from "@/features/wiki/components/wiki-back-link";
import { WikiBulletList } from "@/features/wiki/components/wiki-bullet-list";
import { WikiGroupSection } from "@/features/wiki/components/wiki-group-section";
import { WikiLiveSearchInput } from "@/features/wiki/components/wiki-live-search-input";
import { WikiNoResults } from "@/features/wiki/components/wiki-no-results";
import { WikiPageHeader } from "@/features/wiki/components/wiki-page-header";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiSectionHeading } from "@/features/wiki/components/wiki-section-heading";
import { WikiToc } from "@/features/wiki/components/wiki-toc";
import { resolveSearchQuery, type PageSearchParams } from "@/lib/search-params";
import { filterBySearch, groupByCategory } from "@/features/wiki/wiki-search";

type AccessoryCategory = "Masks" | "Horns and Rings";

type AccessoryItem = {
  name: string;
  category: AccessoryCategory;
  requiredLevel: string;
  imageUrl: string;
  bestFor: string[];
  buffName?: string;
  acquisition?: string[];
  effects: string[];
  changes: string[];
};

const ACCESSORY_ITEMS: AccessoryItem[] = [
  {
    name: "Antique Mask",
    category: "Masks",
    requiredLevel: "Champion Level 30",
    imageUrl: "/assets/img/items/2427.webp",
    bestFor: ["Balanced PvP", "Negative effect protection", "Elemental pressure"],
    acquisition: ["Box from Erenia and Zenas raids", "Drop rate 1%"],
    effects: [
      "Reduces chance of all negative effects by 2%",
      "Increases PvP attack power by 1%",
      "Reduces damage received in PvP by 2% (max. 75%)",
      "All elemental resistance is increased by 3",
      "All attacks are increased by 80",
      "All element energies are increased by 100",
    ],
    changes: ["Required level changed from Level 81 to Champion Level 30", "Old options removed", "Removed from the parchment crafting recipe"],
  },
  {
    name: "Erenia's Crafted Horn",
    category: "Horns and Rings",
    requiredLevel: "Champion Level 30",
    imageUrl: "/assets/img/items/2791.webp",
    bestFor: ["Attack scaling", "PvP offense", "PvP defense"],
    acquisition: ["Simple Raid Box of Erenia: 2.95%", "Legendary Raid Box of Goddess Erenia: 2.96%"],
    effects: [
      "All attacks are increased by 2%",
      "Increases PvP attack power by 8%",
      "Reduces damage received in PvP by 8% (max. 75%)",
    ],
    changes: ["Up to level 4 there is a 15% chance of never getting a bad effect", "Reduces chance of all negative effects by 3%"],
  },
  {
    name: "Zenas' Divine Ring",
    category: "Horns and Rings",
    requiredLevel: "Champion Level 30",
    imageUrl: "/assets/img/items/4049.webp",
    bestFor: ["Attack scaling", "Negative effect protection"],
    acquisition: ["Simple Raid Box of Zenas: 2.86%", "Legendary Raid Box of Goddess Zenas: 2.86%"],
    effects: ["All attacks are increased by 4%"],
    changes: [
      "Required level changed to Champion Level 30",
      "Up to level 4 there is a 15% chance of never getting a bad effect",
      "Reduces chance of all negative effects by 4%",
    ],
  },
];

const CATEGORY_ORDER: AccessoryCategory[] = ["Masks", "Horns and Rings"];

type AccessoriesPageProps = {
  searchParams?: PageSearchParams;
};

function filterAccessories(items: AccessoryItem[], searchQuery: string) {
  return filterBySearch(items, searchQuery, (item) => [
    item.name,
    item.category,
    item.requiredLevel,
    item.buffName,
    ...(item.acquisition ?? []),
    ...item.bestFor,
    ...item.effects,
    ...item.changes,
  ]);
}

function AccessoryCard({
  item,
  labels,
}: {
  item: AccessoryItem;
  labels: {
    bestFor: string;
    buff: string;
    level: string;
    acquisition: string;
    effects: string;
    changes: string;
  };
}) {
  return (
    <article className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex size-[72px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
          <Image
            src={item.imageUrl}
            alt={item.name}
            width={52}
            height={52}
            unoptimized
            className="size-[52px] object-contain [image-rendering:pixelated]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-panel-strong)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--wiki-muted)]">
              <ShieldCheck size={13} />
              {labels.level}: {item.requiredLevel}
            </span>
            {item.buffName ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-accent-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-accent)]">
                <Sparkles size={13} />
                {labels.buff}: {item.buffName}
              </span>
            ) : null}
          </div>

          <h3 className="mt-3 whitespace-normal break-words text-[21px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
            {item.name}
          </h3>

          <div className="mt-3">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">{labels.bestFor}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {item.bestFor.map((tag) => (
                <span key={tag} className="rounded-md bg-[color:var(--wiki-accent-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-accent)]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {item.acquisition ? (
        <div className="mt-5 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <WikiSectionHeading icon={Package} title={labels.acquisition} />
          <ul className="mt-3 grid gap-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)] sm:grid-cols-2">
            {item.acquisition.map((entry) => (
              <li key={entry} className="rounded-md bg-[color:var(--wiki-panel)] px-3 py-2">
                {entry}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <WikiSectionHeading icon={Swords} title={labels.effects} />
          <WikiBulletList items={item.effects} />
        </div>

        <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <WikiSectionHeading icon={Gem} title={labels.changes} />
          <WikiBulletList items={item.changes} />
        </div>
      </div>
    </article>
  );
}

export default async function AccessoriesPage({ searchParams }: AccessoriesPageProps) {
  const t = await getTranslations("accessoriesGuide");
  const wikiT = await getTranslations("wiki");
  const searchQuery = await resolveSearchQuery(searchParams);
  const visibleItems = filterAccessories(ACCESSORY_ITEMS, searchQuery);
  const visibleGroups = groupByCategory(visibleItems, CATEGORY_ORDER, (item) => item.category);
  const labels = {
    bestFor: t("bestForLabel"),
    buff: t("buffLabel"),
    level: t("levelLabel"),
    acquisition: t("acquisitionLabel"),
    effects: t("effectsTitle"),
    changes: t("changesTitle"),
  };

  const tocItems = visibleGroups.map((group) => ({ label: group.category, href: `#${group.anchor}` }));

  return (
    <WikiPageShell
      activeItem="accessories"
      aside={<WikiToc title={wikiT("tocTitle")} items={tocItems} />}
    >
      <WikiPageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <WikiLiveSearchInput initialValue={searchQuery} placeholder={t("searchPlaceholder")} />

      <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">
        <span className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-2">
          {visibleItems.length} {t("itemsLabel")}
        </span>
      </div>

      <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

      <div className="grid gap-8">
        {visibleGroups.length > 0 ? (
          visibleGroups.map((group) => (
            <WikiGroupSection key={group.category} anchor={group.anchor} title={group.category}>
              {group.items.map((item) => (
                <AccessoryCard key={item.name} item={item} labels={labels} />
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
