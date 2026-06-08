import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  ChevronRight,
  Flame,
  Gauge,
  Gift,
  Package,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Swords,
  Trophy,
  UsersRound,
} from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { imgWheelBg } from "@/lib/assets";
import { requireServerAuth } from "@/lib/require-server-auth";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

type SummaryCard = {
  title: string;
  body: string;
  icon: LucideIcon;
};

type Metric = {
  label: string;
  value: string;
  body: string;
};

type CraftingSide = {
  side: string;
  soul: string;
  title: string;
  titleColor: string;
  targetFaction: string;
  effect: string;
  recipes: Array<{
    cost: string;
    output: string;
  }>;
};

const A4_REWORK_OVERVIEW: SummaryCard[] = [
  {
    title: "Delete portal to unknown land",
    body: "The obsolete portal route is removed from the Act 4 flow so players stay inside the intended Glacernon path.",
    icon: ShieldCheck,
  },
  {
    title: "Block rewards for killing an alt",
    body: "Killing your own alternate character no longer grants reputation, faction points, or similar progression rewards.",
    icon: UsersRound,
  },
  {
    title: "Average KDA points",
    body: "Average KDA points are based on kill and death statistics and are exposed in the character window and ranking.",
    icon: Gauge,
  },
];

const A4_POINTS = {
  maximum: "60,000",
  pve: "15",
  pvp: "300",
  reset: "05:00",
  mukrajuDuration: "5 minutes",
  mukrajuHp: "5,000,000 HP",
};

const POINT_GENERATION = [
  ["0-4 players", "300"],
  ["5-9 players", "700"],
  ["10-19 players", "850"],
  ["20-39 players", "1,000"],
  ["40-59 players", "1,250"],
  ["60-79 players", "2,250"],
  ["80-99 players", "3,500"],
  ["100+ players", "4,500"],
];

const ITEM_REWORK: SummaryCard[] = [
  {
    title: "Limited linking",
    body: "The reworked limited items can only be linked with their own matching copy.",
    icon: Package,
  },
  {
    title: "Wing stat reduction",
    body: "Resistance 13% -> 10%, Dodge +184 -> +94, and Hit rate +184 -> +94.",
    icon: Sparkles,
  },
  {
    title: "Second item reduction",
    body: "Resistance 13% -> 10% after deleting the old bonus set.",
    icon: ShieldCheck,
  },
];

const NEW_SOULS = [
  {
    name: "Angel's Lingering Soul",
    side: "Angel",
    body: "Limited crafting material. A soul taken from a fallen enemy, you can feel its energy.",
  },
  {
    name: "Demon's Lingering Soul",
    side: "Demon",
    body: "Limited crafting material. A soul taken from a fallen enemy, you can feel its energy.",
  },
];

const CRAFTING_SIDES: CraftingSide[] = [
  {
    side: "Angel Side",
    soul: "Angel's Lingering Soul",
    title: "Skytaker",
    titleColor: "White",
    targetFaction: "Demon",
    effect: "Increases damage against players of the Demon faction by 10% in Act 4. Movement speed +1 in Act 4.",
    recipes: [
      { cost: "x1", output: "Angel wing option item x1" },
      { cost: "x3", output: "Angel faction material x1" },
      { cost: "x3", output: "Blue flower bundle x5" },
      { cost: "x5", output: "Potion bundle x10" },
      { cost: "x10", output: "White Act 4 wing item x1" },
      { cost: "x50", output: "Golden equipment box x1" },
      { cost: "x50", output: "Blue equipment box x1" },
      { cost: "x50", output: "Reduced-stat equipment item x1" },
      { cost: "x100", output: "Horn material x1" },
      { cost: "x999", output: "New Title - Skytaker" },
    ],
  },
  {
    side: "Demon Side",
    soul: "Demon's Lingering Soul",
    title: "Helltaker",
    titleColor: "Black",
    targetFaction: "Angel",
    effect: "Increases damage against players of the Angel faction by 10% in Act 4. Movement speed +1 in Act 4.",
    recipes: [
      { cost: "x1", output: "Demon wing option item x1" },
      { cost: "x3", output: "Demon faction material x1" },
      { cost: "x3", output: "Blue flower bundle x5" },
      { cost: "x5", output: "Potion bundle x10" },
      { cost: "x10", output: "Dark Act 4 wing item x1" },
      { cost: "x50", output: "Golden equipment box x1" },
      { cost: "x50", output: "Blue equipment box x1" },
      { cost: "x50", output: "Reduced-stat equipment item x1" },
      { cost: "x100", output: "Horn material x1" },
      { cost: "x999", output: "New Title - Helltaker" },
    ],
  },
];

const RANKING_REWARDS = [
  { rank: "Top 1", rewards: ["Champion medal (30 days)", "Ranking title item (30 days)", "orange token x10"] },
  { rank: "Top 2", rewards: ["Runner-up medal (30 days)", "Ranking title item (30 days)", "orange token x7"] },
  { rank: "Top 3", rewards: ["Third-place medal (30 days)", "Ranking title item (30 days)", "orange token x5"] },
  { rank: "Top 4-10", rewards: ["Trophy medal (30 days)", "orange token x1"] },
  { rank: "Top 11-20", rewards: ["Sword medal (30 days)", "orange token x2"] },
  { rank: "Top 21-50", rewards: ["orange token x1"] },
];

const MONTHLY_EFFECTS = [
  {
    title: "Offensive monthly effect",
    body: "PvP damage in Glacernon +1% and Damage taken in Glacernon -1%. Drop, transactions, and sale are disabled. Cost: 0 Gold.",
  },
  {
    title: "Defensive monthly effect",
    body: "Damage taken in Glacernon -1%. Drop, transactions, and sale are disabled. Cost: 0 Gold.",
  },
];

function SectionHeading({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
      <Icon size={16} strokeWidth={2} />
      {title}
    </div>
  );
}

function SummaryGrid({ cards }: { cards: SummaryCard[] }) {
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <article key={card.title} className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-4">
            <div className="flex size-10 items-center justify-center rounded-md bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)]">
              <Icon size={20} strokeWidth={2} />
            </div>
            <h3 className="mt-4 text-[16px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{card.title}</h3>
            <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">{card.body}</p>
          </article>
        );
      })}
    </div>
  );
}

function MetricGrid() {
  const metrics: Metric[] = [
    { label: "Maximum faction points", value: A4_POINTS.maximum, body: "Faction progress caps at the configured maximum." },
    { label: "PvE kill", value: A4_POINTS.pve, body: "Faction points per eligible monster kill." },
    { label: "PvP kill", value: A4_POINTS.pvp, body: "Faction points per eligible player kill." },
    { label: "Daily reset", value: A4_POINTS.reset, body: "Act 4 points reset time." },
    { label: "Mukraju window", value: A4_POINTS.mukrajuDuration, body: "Mukraju remains active for the configured duration." },
    { label: "Mukraju health", value: A4_POINTS.mukrajuHp, body: "Angel and Demon Mukraju spawns use this HP override." },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {metrics.map((metric) => (
        <article key={metric.label} className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-4 py-3">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">{metric.label}</p>
          <p className="mt-1 text-[22px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{metric.value}</p>
          <p className="mt-2 text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{metric.body}</p>
        </article>
      ))}
    </div>
  );
}

function PointGenerationTable() {
  return (
    <div className="overflow-hidden rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)]">
      {POINT_GENERATION.map(([players, points]) => (
        <div key={players} className="grid grid-cols-[minmax(0,1fr)_110px] border-b border-[color:var(--wiki-border-soft)] last:border-b-0">
          <div className="px-4 py-3 text-[13px] font-semibold text-[color:var(--wiki-muted)]">{players}</div>
          <div className="border-l border-[color:var(--wiki-border-soft)] px-4 py-3 text-right text-[13px] font-extrabold text-[color:var(--wiki-text)]">
            {points}
          </div>
        </div>
      ))}
    </div>
  );
}

function SoulCards() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {NEW_SOULS.map((soul) => (
        <article key={soul.name} className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-4">
          <span className="inline-flex rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
            {soul.side}
          </span>
          <h3 className="mt-3 text-[18px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{soul.name}</h3>
          <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">{soul.body}</p>
        </article>
      ))}
    </div>
  );
}

function CraftingSideCard({ side }: { side: CraftingSide }) {
  return (
    <article className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <span className="inline-flex rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
            {side.side}
          </span>
          <h3 className="mt-3 text-[22px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{side.title}</h3>
          <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
            {side.titleColor} title. {side.effect}
          </p>
        </div>
        <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2 text-[12px] font-extrabold text-[color:var(--wiki-purple)]">
          Uses {side.soul}
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {side.recipes.map((recipe) => (
          <div key={`${side.side}-${recipe.cost}-${recipe.output}`} className="grid grid-cols-[70px_minmax(0,1fr)] rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
            <div className="flex items-center justify-center border-r border-[color:var(--wiki-border-soft)] px-3 py-2 text-[13px] font-extrabold text-[color:var(--wiki-purple)]">
              {recipe.cost}
            </div>
            <div className="min-w-0 px-3 py-2 text-[13px] font-semibold leading-5 text-[color:var(--wiki-text)]">{recipe.output}</div>
          </div>
        ))}
      </div>
    </article>
  );
}

function RankingRewards() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {RANKING_REWARDS.map((entry) => (
        <article key={entry.rank} className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-4">
          <h3 className="text-[18px] font-extrabold text-[color:var(--wiki-text)]">{entry.rank}</h3>
          <ul className="mt-3 grid gap-2">
            {entry.rewards.map((reward) => (
              <li key={reward} className="flex items-start gap-2 text-[13px] font-semibold leading-5 text-[color:var(--wiki-muted)]">
                <Gift size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-[color:var(--wiki-purple)]" />
                <span>{reward}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function MonthlyEffects() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {MONTHLY_EFFECTS.map((effect) => (
        <article key={effect.title} className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-4">
          <h3 className="text-[18px] font-extrabold text-[color:var(--wiki-text)]">{effect.title}</h3>
          <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">{effect.body}</p>
          <p className="mt-3 rounded-md bg-[color:var(--wiki-purple-soft)] px-3 py-2 text-[12px] font-extrabold text-[color:var(--wiki-purple)]">
            These effects expire on the monthly reset.
          </p>
        </article>
      ))}
    </div>
  );
}

function TableOfContents({
  title,
  labels,
}: {
  title: string;
  labels: {
    overview: string;
    points: string;
    items: string;
    crafting: string;
    ranking: string;
    effects: string;
  };
}) {
  const items = [
    ["overview", labels.overview],
    ["points", labels.points],
    ["items", labels.items],
    ["crafting", labels.crafting],
    ["ranking", labels.ranking],
    ["effects", labels.effects],
  ] as const;

  return (
    <aside className="hidden xl:block xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-8">
      <div className="sticky top-[102px] pt-[2px]">
        <h2 className="mb-7 text-[12px] font-extrabold text-[color:var(--wiki-muted)]">{title}</h2>
        <nav className="space-y-5 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
          {items.map(([href, label]) => (
            <a key={href} href={`#${href}`} className="block transition-colors hover:text-[color:var(--wiki-text)]">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}

export default async function Act4ReworkPage() {
  await requireServerAuth("/act4-rework");

  const t = await getTranslations("act4ReworkGuide");
  const wikiT = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(wikiT, "act4Rework");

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
            <p className="mt-3 max-w-[680px] text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              {t("subtitle")}
            </p>
          </header>

          <section id="overview" className="mt-8 scroll-mt-28">
            <SectionHeading icon={ScrollText} title={t("overviewTitle")} />
            <div className="mt-4">
              <SummaryGrid cards={A4_REWORK_OVERVIEW} />
            </div>
          </section>

          <section id="points" className="mt-8 scroll-mt-28">
            <SectionHeading icon={Flame} title={t("pointsTitle")} />
            <div className="mt-4 grid gap-4">
              <MetricGrid />
              <PointGenerationTable />
            </div>
          </section>

          <section id="items" className="mt-8 scroll-mt-28">
            <SectionHeading icon={Package} title={t("itemsTitle")} />
            <div className="mt-4 grid gap-4">
              <SummaryGrid cards={ITEM_REWORK} />
              <SoulCards />
            </div>
          </section>

          <section id="crafting" className="mt-8 scroll-mt-28">
            <SectionHeading icon={Swords} title={t("craftingTitle")} />
            <div className="mt-4 grid gap-5">
              {CRAFTING_SIDES.map((side) => (
                <CraftingSideCard key={side.side} side={side} />
              ))}
            </div>
          </section>

          <section id="ranking" className="mt-8 scroll-mt-28">
            <SectionHeading icon={Trophy} title={t("rankingTitle")} />
            <div className="mt-4">
              <RankingRewards />
            </div>
          </section>

          <section id="effects" className="mt-8 scroll-mt-28">
            <SectionHeading icon={CalendarDays} title={t("effectsTitle")} />
            <div className="mt-4">
              <MonthlyEffects />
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
          labels={{
            overview: t("toc.overview"),
            points: t("toc.points"),
            items: t("toc.items"),
            crafting: t("toc.crafting"),
            ranking: t("toc.ranking"),
            effects: t("toc.effects"),
          }}
        />
      </section>

      <Footer />
    </main>
  );
}
