import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import { ChevronRight, Gem, MapPin, ShieldCheck, Sparkles, Swords } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WikiLiveSearchInput } from "@/components/wiki/wiki-live-search-input";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { imgWheelBg } from "@/lib/assets";
import { requireServerAuth } from "@/lib/require-server-auth";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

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

type JewelGroup = {
  category: JewelCategory;
  anchor: string;
  items: JewelItem[];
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
  searchParams?: Promise<{
    search?: string | string[];
  }>;
};

async function resolveSearchQuery(searchParams?: JewelsPageProps["searchParams"]) {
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

function groupJewels(items: JewelItem[]): JewelGroup[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    anchor: slugify(category),
    items: items.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);
}

function filterJewels(items: JewelItem[], searchQuery: string) {
  const normalizedQuery = searchQuery.toLocaleLowerCase();

  if (!normalizedQuery) {
    return items;
  }

  return items.filter((item) => {
    const searchableText = [
      item.name,
      item.category,
      item.type,
      item.requiredLevel,
      ...item.drops.flatMap((drop) => [drop.label, drop.detail]),
      ...item.effects,
      ...item.notes,
    ]
      .join(" ")
      .toLocaleLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

function SectionHeading({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
      <Icon size={16} strokeWidth={2} />
      {title}
    </div>
  );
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
            <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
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
        <SectionHeading icon={MapPin} title={labels.drops} />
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
          <SectionHeading icon={Swords} title={labels.effects} />
          <ul className="mt-3 space-y-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
            {item.effects.map((effect) => (
              <li key={effect} className="flex gap-2">
                <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[color:var(--wiki-purple)]" />
                <span>{effect}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <SectionHeading icon={Sparkles} title={labels.notes} />
          <ul className="mt-3 space-y-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
            {item.notes.map((note) => (
              <li key={note} className="flex gap-2">
                <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[color:var(--wiki-purple)]" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function JewelGroupSection({
  group,
  labels,
}: {
  group: JewelGroup;
  labels: Parameters<typeof JewelCard>[0]["labels"];
}) {
  return (
    <section id={group.anchor} className="scroll-mt-28">
      <h2 className="text-[24px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{group.category}</h2>
      <div className="mt-4 grid gap-5">
        {group.items.map((item) => (
          <JewelCard key={item.name} item={item} labels={labels} />
        ))}
      </div>
    </section>
  );
}

function TableOfContents({ title, groups }: { title: string; groups: JewelGroup[] }) {
  return (
    <aside className="hidden xl:sticky xl:top-[102px] xl:block xl:max-h-[calc(100dvh-130px)] xl:self-start xl:overflow-y-auto xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-8">
      <div className="pt-[2px]">
        <h2 className="mb-6 text-[12px] font-extrabold text-[color:var(--wiki-muted)]">{title}</h2>
        <nav className="space-y-4 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
          {groups.map((group) => (
            <a key={group.anchor} href={`#${group.anchor}`} className="block transition-colors hover:text-[color:var(--wiki-text)]">
              {group.category}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}

export default async function JewelsPage({ searchParams }: JewelsPageProps) {
  await requireServerAuth("/jewels");

  const t = await getTranslations("jewelsGuide");
  const wikiT = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(wikiT, "jewels");
  const searchQuery = await resolveSearchQuery(searchParams);
  const visibleItems = filterJewels(JEWEL_ITEMS, searchQuery);
  const visibleGroups = groupJewels(visibleItems);
  const labels = {
    level: t("levelLabel"),
    type: t("typeLabel"),
    drops: t("dropsTitle"),
    effects: t("effectsTitle"),
    notes: t("notesTitle"),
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

          <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">
            <span className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-2">
              {visibleItems.length} {t("itemsLabel")}
            </span>
          </div>

          <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

          <div className="grid gap-8">
            {visibleGroups.length > 0 ? (
              visibleGroups.map((group) => (
                <JewelGroupSection key={group.category} group={group} labels={labels} />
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
