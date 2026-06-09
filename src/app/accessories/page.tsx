import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import { ChevronRight, Gem, Package, ShieldCheck, Sparkles, Swords } from "lucide-react";
import { WikiLiveSearchInput } from "@/components/wiki/wiki-live-search-input";
import { WikiPageShell } from "@/components/wiki/wiki-page-shell";
import { WikiToc } from "@/components/wiki/wiki-toc";
import { requireServerAuth } from "@/lib/require-server-auth";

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

type AccessoryGroup = {
  category: AccessoryCategory;
  anchor: string;
  items: AccessoryItem[];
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
  searchParams?: Promise<{
    search?: string | string[];
  }>;
};

async function resolveSearchQuery(searchParams?: AccessoriesPageProps["searchParams"]) {
  const resolvedSearchParams = await searchParams;
  const value = resolvedSearchParams?.search;
  const searchValue = Array.isArray(value) ? value[0] : value;

  return typeof searchValue === "string" ? searchValue.trim() : "";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function groupAccessories(items: AccessoryItem[]): AccessoryGroup[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    anchor: slugify(category),
    items: items.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);
}

function filterAccessories(items: AccessoryItem[], searchQuery: string) {
  const normalizedQuery = searchQuery.toLocaleLowerCase();

  if (!normalizedQuery) {
    return items;
  }

  return items.filter((item) => {
    const searchableText = [
      item.name,
      item.category,
      item.requiredLevel,
      item.buffName,
      ...(item.acquisition ?? []),
      ...item.bestFor,
      ...item.effects,
      ...item.changes,
    ]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

function SectionHeading({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-accent)]">
      <Icon size={16} strokeWidth={2} />
      {title}
    </div>
  );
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
          <SectionHeading icon={Package} title={labels.acquisition} />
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
          <SectionHeading icon={Swords} title={labels.effects} />
          <ul className="mt-3 space-y-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
            {item.effects.map((effect) => (
              <li key={effect} className="flex gap-2">
                <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[color:var(--wiki-accent)]" />
                <span>{effect}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <SectionHeading icon={Gem} title={labels.changes} />
          <ul className="mt-3 space-y-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
            {item.changes.map((change) => (
              <li key={change} className="flex gap-2">
                <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[color:var(--wiki-accent)]" />
                <span>{change}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function AccessoryGroupSection({
  group,
  labels,
}: {
  group: AccessoryGroup;
  labels: Parameters<typeof AccessoryCard>[0]["labels"];
}) {
  return (
    <section id={group.anchor} className="scroll-mt-28">
      <h2 className="text-[24px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{group.category}</h2>
      <div className="mt-4 grid gap-5">
        {group.items.map((item) => (
          <AccessoryCard key={item.name} item={item} labels={labels} />
        ))}
      </div>
    </section>
  );
}

export default async function AccessoriesPage({ searchParams }: AccessoriesPageProps) {
  await requireServerAuth("/accessories");

  const t = await getTranslations("accessoriesGuide");
  const wikiT = await getTranslations("wiki");
  const searchQuery = await resolveSearchQuery(searchParams);
  const visibleItems = filterAccessories(ACCESSORY_ITEMS, searchQuery);
  const visibleGroups = groupAccessories(visibleItems);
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
      <header>
        <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--wiki-accent)]">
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

      <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">
        <span className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-2">
          {visibleItems.length} {t("itemsLabel")}
        </span>
      </div>

      <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

      <div className="grid gap-8">
        {visibleGroups.length > 0 ? (
          visibleGroups.map((group) => (
            <AccessoryGroupSection key={group.category} group={group} labels={labels} />
          ))
        ) : (
          <div className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 py-5 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
            {t("noSearchResults")}
          </div>
        )}
      </div>

      <a
        href="/wiki"
        className="mt-6 flex min-h-[64px] items-center justify-between gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-5 transition-colors hover:border-[color:var(--wiki-accent)]"
      >
        <span className="min-w-0">
          <span className="block text-[13px] font-semibold text-[color:var(--wiki-muted)]">{t("backLabel")}</span>
          <span className="block text-[15px] font-extrabold text-[color:var(--wiki-text)]">{wikiT("title")}</span>
        </span>
        <ChevronRight size={18} strokeWidth={1.9} className="shrink-0 text-[color:var(--wiki-muted)]" />
      </a>
    </WikiPageShell>
  );
}
