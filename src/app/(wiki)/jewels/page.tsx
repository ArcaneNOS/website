import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/jewels");

import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Gem, MapPin, ShieldCheck, Sparkles, Swords } from "lucide-react";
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

type JewelCategory = "Ancient Diamond Set" | "Act 5 Kertos Set";

type DropEntry = {
  label: string;
  detail: string;
};

type JewelItem = {
  name: string;
  category: JewelCategory;
  type: string;
  requiredLevel: string;
  imageUrl: string;
  drops: DropEntry[];
  effects: string[];
  notes: string[];
};

const GLACERNON_QUEST_DROP: DropEntry = {
  label: "Quest reward: Glacernon",
  detail: "Complete Go to Rudin Albisco! to receive Glacernon Equipment Box x1; the box contains this accessory.",
};

const JEWEL_ITEMS: JewelItem[] = [
  {
    name: "Ancient Diamond Necklace",
    category: "Ancient Diamond Set",
    type: "Necklace",
    requiredLevel: "Lv. 53",
    imageUrl: "/assets/img/items/312.webp",
    drops: [
      { label: "Simple Raid Box of Dark Castra", detail: "Castra raid box reward, 9.95% per reward draw" },
      { label: "Legendary Raid Box of Dark Castra", detail: "Legendary Castra raid box reward, 9.95% per reward draw" },
      { label: "Weak Deathwitch in Shanera Dungeon -3", detail: "Low chance monster drop" },
    ],
    effects: ["Attack damage is increased by 25", "Defence is increased by 14"],
    notes: ["Previous fire element option is removed", "All old extra options are removed"],
  },
  {
    name: "Ancient Diamond Ring",
    category: "Ancient Diamond Set",
    type: "Ring",
    requiredLevel: "Lv. 54",
    imageUrl: "/assets/img/items/313.webp",
    drops: [
      { label: "Simple Raid Box of Dark Castra", detail: "Castra raid box reward, 9.95% per reward draw" },
      { label: "Legendary Raid Box of Dark Castra", detail: "Legendary Castra raid box reward, 9.95% per reward draw" },
      { label: "Deathwitch in Shanera Dungeon -3", detail: "Low chance monster drop" },
    ],
    effects: ["Attack damage is increased by 25", "Defence is increased by 14"],
    notes: ["Previous water element option is removed", "All old extra options are removed"],
  },
  {
    name: "Ancient Diamond Bracelet",
    category: "Ancient Diamond Set",
    type: "Bracelet",
    requiredLevel: "Lv. 55",
    imageUrl: "/assets/img/items/314.webp",
    drops: [
      { label: "Simple Raid Box of Dark Castra", detail: "Castra raid box reward, 9.95% per reward draw" },
      { label: "Legendary Raid Box of Dark Castra", detail: "Legendary Castra raid box reward, 9.95% per reward draw" },
      { label: "Strong Deathwitch in Shanera Dungeon -4", detail: "Low chance monster drop" },
    ],
    effects: ["Attack damage is increased by 25", "Defence is increased by 14"],
    notes: ["Previous magic defence option is removed", "All old extra options are removed"],
  },
  {
    name: "Kertos' Collar",
    category: "Act 5 Kertos Set",
    type: "Necklace",
    requiredLevel: "Lv. 83",
    imageUrl: "/assets/img/items/2440.webp",
    drops: [{ label: "Hell Knight in Hell's Gate 4", detail: "Low chance monster drop" }, GLACERNON_QUEST_DROP],
    effects: ["Attack damage is increased by 25", "All element energies are increased by 24", "Magic defence is increased by 40"],
    notes: ["Carries Kertos' fury and keeps its element-energy identity"],
  },
  {
    name: "Grail's Ring",
    category: "Act 5 Kertos Set",
    type: "Ring",
    requiredLevel: "Lv. 83",
    imageUrl: "/assets/img/items/2438.webp",
    drops: [
      { label: "Hell Knight in Hell's Gate 4", detail: "Low chance monster drop" },
      { label: "Archtheridon Hellduke in Heaven's Gate 4", detail: "Low chance monster drop" },
      GLACERNON_QUEST_DROP,
    ],
    effects: ["Attack damage is increased by 25", "All element energies are increased by 24", "Melee defence is increased by 40"],
    notes: ["Keeps Grail's energy while adding flat attack damage"],
  },
  {
    name: "Katol's Bracelet",
    category: "Act 5 Kertos Set",
    type: "Bracelet",
    requiredLevel: "Lv. 83",
    imageUrl: "/assets/img/items/2436.webp",
    drops: [{ label: "Archtheridon Hellduke in Heaven's Gate 4", detail: "Low chance monster drop" }, GLACERNON_QUEST_DROP],
    effects: ["Attack damage is increased by 25", "All element energies are increased by 24", "Ranged defence is increased by 40"],
    notes: ["Keeps Katol's rage while adding flat attack damage"],
  },
];

const CATEGORY_ORDER: JewelCategory[] = ["Ancient Diamond Set", "Act 5 Kertos Set"];

type JewelsPageProps = {
  searchParams?: PageSearchParams;
};

function filterJewels(items: JewelItem[], searchQuery: string) {
  return filterBySearch(items, searchQuery, (item) => [
    item.name,
    item.category,
    item.type,
    item.requiredLevel,
    ...item.drops.flatMap((drop) => [drop.label, drop.detail]),
    ...item.effects,
    ...item.notes,
  ]);
}

function JewelCard({
  item,
  labels,
}: {
  item: JewelItem;
  labels: {
    level: string;
    type: string;
    drops: string;
    effects: string;
    notes: string;
  };
}) {
  return (
    <article className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex size-[76px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
          <Image
            src={item.imageUrl}
            alt={item.name}
            width={58}
            height={58}
            unoptimized
            className="size-[58px] object-contain [image-rendering:pixelated]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-panel-strong)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--wiki-muted)]">
              <ShieldCheck size={13} />
              {labels.level}: {item.requiredLevel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-accent-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-accent)]">
              <Gem size={13} />
              {labels.type}: {item.type}
            </span>
          </div>

          <h3 className="mt-3 whitespace-normal break-words text-[22px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
            {item.name}
          </h3>
        </div>
      </div>

      <div className="mt-5 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
        <WikiSectionHeading icon={MapPin} title={labels.drops} />
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {item.drops.map((drop) => (
            <div key={`${item.name}-${drop.label}`} className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-2">
              <p className="text-[13px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{drop.label}</p>
              <p className="mt-1 text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{drop.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <WikiSectionHeading icon={Swords} title={labels.effects} />
          <WikiBulletList items={item.effects} />
        </div>

        <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <WikiSectionHeading icon={Sparkles} title={labels.notes} />
          <WikiBulletList items={item.notes} />
        </div>
      </div>
    </article>
  );
}

export default async function JewelsPage({ searchParams }: JewelsPageProps) {
  const t = await getTranslations("jewelsGuide");
  const wikiT = await getTranslations("wiki");
  const searchQuery = await resolveSearchQuery(searchParams);
  const visibleItems = filterJewels(JEWEL_ITEMS, searchQuery);
  const visibleGroups = groupByCategory(visibleItems, CATEGORY_ORDER, (item) => item.category);
  const labels = {
    level: t("levelLabel"),
    type: t("typeLabel"),
    drops: t("dropsTitle"),
    effects: t("effectsTitle"),
    notes: t("notesTitle"),
  };

  const tocItems = visibleGroups.map((group) => ({ label: group.category, href: `#${group.anchor}` }));

  return (
    <WikiPageShell
      activeItem="jewels"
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
                <JewelCard key={item.name} item={item} labels={labels} />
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
