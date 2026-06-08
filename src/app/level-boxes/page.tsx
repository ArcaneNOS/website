import Image from "next/image";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import { Boxes, ChevronRight, Gauge, ScrollText, Sparkles } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { imgWheelBg } from "@/lib/assets";
import { getItemIconUrl } from "@/lib/item-icons";
import { requireServerAuth } from "@/lib/require-server-auth";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

type GuideItem = {
  name: string;
  iconId: number;
};

type ClassGearSet = {
  className: string;
  main: GuideItem;
  secondary: GuideItem;
  armor: GuideItem;
};

type LevelBox = {
  name: string;
  badge: string;
  body: string;
  iconId: number;
  quest: LevelBoxQuest;
  gear: ClassGearSet[];
  extras?: GuideItem[];
};

type LevelBoxQuest = {
  title: string;
  objective: string;
  action: string;
  reward: string;
  npc: string;
  map: string;
};

type ShellGroup = {
  title: string;
  items: string[];
};

type ShellKind = "main" | "secondary" | "armor";

type ScalingEntry = {
  className: string;
  equipment: Array<{
    item: GuideItem;
    stats: string[];
  }>;
};

const LEVEL_BOXES: LevelBox[] = [
  {
    name: "Glacernon Equipment Box",
    badge: "R6+8",
    body: "Opens into class equipment plus the Glacernon accessory set.",
    iconId: 1744,
    quest: {
      title: "Glacernon",
      objective: "Go to Rudin Albisco!",
      action: "Talk to Rudin Albisco when you have 1 Latheore's Egg.",
      reward: "Glacernon Equipment Box x1",
      npc: "Rudin Albisco",
      map: "NosVille",
    },
    gear: [
      {
        className: "Swordman",
        main: { name: "Great Leader's Cut Sword", iconId: 4001 },
        secondary: { name: "Great Leader's Crossbow", iconId: 352 },
        armor: { name: "Commander's Heavy Armour", iconId: 360 },
      },
      {
        className: "Archer",
        main: { name: "Great Leader's Recurve Bow", iconId: 4003 },
        secondary: { name: "Great Leader's Knife", iconId: 351 },
        armor: { name: "Commander's Leather Armour", iconId: 359 },
      },
      {
        className: "Mage",
        main: { name: "Great Leader's Magic Wand", iconId: 4005 },
        secondary: { name: "Great Leader's Magic Weapon", iconId: 355 },
        armor: { name: "Commander's Robe", iconId: 358 },
      },
      {
        className: "Martial Artist",
        main: { name: "Cold Metal Gauntlet", iconId: 4019 },
        secondary: { name: "One-Horse Gold Token", iconId: 4067 },
        armor: { name: "Desert Robbers' Armour", iconId: 4034 },
      },
    ],
    extras: [
      { name: "Katol's Bracelet", iconId: 2436 },
      { name: "Grail's Ring", iconId: 2438 },
      { name: "Kertos' Collar", iconId: 2440 },
    ],
  },
  {
    name: "Graham Equipment Box",
    badge: "R6+8",
    body: "Opens into class equipment from the Orc Warchief and Sekraz sets.",
    iconId: 1744,
    quest: {
      title: "Angels vs. Demons 27",
      objective: "Tell Graham the result.",
      action: "Conversation with Crusader Graham.",
      reward: "Graham Equipment Box x1",
      npc: "Crusader Graham",
      map: "NosVille",
    },
    gear: [
      {
        className: "Swordman",
        main: { name: "Orc Warchief's Sword", iconId: 4160 },
        secondary: { name: "Orc Warchief's Crossbow", iconId: 4172 },
        armor: { name: "Sekraz Stone Armour", iconId: 4184 },
      },
      {
        className: "Archer",
        main: { name: "Orc Sniper's Bow", iconId: 4163 },
        secondary: { name: "Orc Assassin's Dagger", iconId: 4175 },
        armor: { name: "Orc Hunter Leather Armour", iconId: 4187 },
      },
      {
        className: "Mage",
        main: { name: "Warlock's Divine Staff", iconId: 4166 },
        secondary: { name: "Orc Spell Gun", iconId: 4178 },
        armor: { name: "Orc Mage Battle Gear", iconId: 4190 },
      },
      {
        className: "Martial Artist",
        main: { name: "Orc Sekraz Gauntlets", iconId: 4169 },
        secondary: { name: "Sekraz Jade Token", iconId: 4181 },
        armor: { name: "Light Sekraz Armour", iconId: 4193 },
      },
    ],
  },
];

const LEVEL_BOX_SHELLS: ShellGroup[] = [
  {
    title: "Main weapon",
    items: [
      "Critical Damage +45%",
      "Wands receive Anti Magic Disorder instead of critical damage",
      "Enhanced Damage +120",
      "SL Property +11",
      "SL Damage +11",
      "Damage to Demons +11%",
      "Damage to Angels +11%",
      "Damage to Monsters +11%",
      "Combat EXP +10%",
    ],
  },
  {
    title: "Secondary weapon",
    items: ["SL Energy +11", "SL Defence +11", "Job EXP +10%"],
  },
  {
    title: "Armor",
    items: [
      "Reduced chance of receiving critical hits +8%",
      "Long range defence +130",
      "Melee defence +130",
      "All defence +130",
      "Item recovery +60%",
    ],
  },
];

function getShellGroup(kind: ShellKind) {
  const indexByKind: Record<ShellKind, number> = {
    main: 0,
    secondary: 1,
    armor: 2,
  };

  return LEVEL_BOX_SHELLS[indexByKind[kind]];
}

const EQUIPMENT_SCALING = {
  capLevel: 74,
  formula: "Final stat = round(base stat x (1 + rate x level gap / 100))",
  notes: [
    "The level gap is min(character level, 74) minus the equipment minimum level.",
    "Only listed normal equipment scales. Heroic equipment and unlisted gear keep their normal stats.",
    "Extra instance stats are added separately after the scaled base value.",
  ],
  classes: [
    {
      className: "Archer",
      equipment: [
        { item: { name: "Sentinel Look", iconId: 295 }, stats: ["Melee Defence: 1.07% per level", "Ranged Defence: 1.61% per level", "Magic Defence: 0.65% per level", "Dodge: 1.38% per level"] },
        { item: { name: "Scrammer", iconId: 289 }, stats: ["Damage: 1.92% per level", "Hit Rate: 1.77% per level"] },
        { item: { name: "Bow of Courage", iconId: 42 }, stats: ["Damage: 1.72% per level", "Hit Rate: 1.61% per level"] },
      ],
    },
    {
      className: "Mage",
      equipment: [
        { item: { name: "Blue Robe of the Wise", iconId: 271 }, stats: ["Melee Defence: 0.95% per level", "Ranged Defence: 1.91% per level", "Magic Defence: 1.45% per level", "Dodge: 1.59% per level"] },
        { item: { name: "Magic Spell Gun", iconId: 88 }, stats: ["Damage: 2.36% per level", "Hit Rate: 2.10% per level"] },
        { item: { name: "Magic Spell Wand", iconId: 153 }, stats: ["Damage: 2.21% per level", "Concentration: 0% per level"] },
      ],
    },
    {
      className: "Swordman",
      equipment: [
        { item: { name: "Brave Defender", iconId: 297 }, stats: ["Melee Defence: 1.87% per level", "Ranged Defence: 1.24% per level", "Magic Defence: 0.84% per level", "Dodge: 1.70% per level"] },
        { item: { name: "Crossbow of Courage", iconId: 77 }, stats: ["Damage: 1.55% per level", "Hit Rate: 1.25% per level"] },
        { item: { name: "Knight's Sword", iconId: 140 }, stats: ["Damage: 1.82% per level", "Hit Rate: 1.45% per level"] },
      ],
    },
    {
      className: "Martial Artist",
      equipment: [
        { item: { name: "Trainee Martial Artist's Uniform", iconId: 4029 }, stats: ["Melee Defence: 1.70% per level", "Ranged Defence: 1.43% per level", "Magic Defence: 1.42% per level", "Dodge: 1.41% per level"] },
        { item: { name: "One-Horse Bronze Token", iconId: 4061 }, stats: ["Damage: 1.51% per level", "Hit Rate: 1.35% per level"] },
        { item: { name: "Short Riding Gauntlet", iconId: 4012 }, stats: ["Damage: 1.75% per level", "Hit Rate: 1.55% per level"] },
      ],
    },
  ] satisfies ScalingEntry[],
};

function SectionHeading({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
      <Icon size={16} strokeWidth={2} />
      {title}
    </div>
  );
}

function ItemIcon({ item, size = 42 }: { item: GuideItem; size?: number }) {
  return (
    <Image
      src={getItemIconUrl(item.iconId)}
      alt={item.name}
      width={size}
      height={size}
      unoptimized
      className="object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)] [image-rendering:pixelated]"
      style={{ width: size, height: size }}
    />
  );
}

function ShellPopover({ group, shellLabel, children }: { group: ShellGroup; shellLabel: string; children: ReactNode }) {
  return (
    <details className="group/shell relative min-w-0">
      <summary
        aria-label={shellLabel}
        className="block cursor-pointer list-none rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-2 transition-colors hover:border-[color:var(--wiki-purple)] [&::-webkit-details-marker]:hidden"
      >
        {children}
      </summary>
      <div className="absolute left-0 top-[calc(100%+8px)] z-30 hidden w-[min(320px,calc(100vw-64px))] rounded-md border border-[color:var(--wiki-border)] bg-[#08172e] p-3 shadow-[0_18px_45px_rgba(0,0,0,0.45)] group-open/shell:block">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">{group.title}</p>
        <ul className="mt-3 grid gap-2">
          {group.items.map((item) => (
            <li key={item} className="flex gap-2 text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">
              <Sparkles size={14} strokeWidth={2} className="mt-0.5 shrink-0 text-[color:var(--wiki-purple)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

function SmallItemCard({ item, shellGroup, shellLabel }: { item: GuideItem; shellGroup?: ShellGroup; shellLabel?: string }) {
  const content = (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex size-[42px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
        <ItemIcon item={item} size={34} />
      </div>
      <span className="min-w-0 break-words text-[12px] font-extrabold leading-4 text-[color:var(--wiki-text)]">{item.name}</span>
    </div>
  );

  if (shellGroup && shellLabel) {
    return (
      <ShellPopover group={shellGroup} shellLabel={shellLabel}>
        {content}
      </ShellPopover>
    );
  }

  return (
    <div className="min-w-0 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-2">
      {content}
    </div>
  );
}

function GearSetGrid({ gear, shellLabel }: { gear: ClassGearSet[]; shellLabel: string }) {
  return (
    <div className="grid gap-3">
      {gear.map((set) => (
        <article key={set.className} className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <h3 className="text-[13px] font-extrabold uppercase tracking-[0.05em] text-[color:var(--wiki-purple)]">{set.className}</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <SmallItemCard item={set.main} shellGroup={getShellGroup("main")} shellLabel={shellLabel} />
            <SmallItemCard item={set.secondary} shellGroup={getShellGroup("secondary")} shellLabel={shellLabel} />
            <SmallItemCard item={set.armor} shellGroup={getShellGroup("armor")} shellLabel={shellLabel} />
          </div>
        </article>
      ))}
    </div>
  );
}

function LevelBoxCard({
  box,
  labels,
}: {
  box: LevelBox;
  labels: {
    boxesBody: string;
    questTitle: string;
    questObjectiveLabel: string;
    questRewardLabel: string;
    classLabel: string;
    gearLabel: string;
    shellLabel: string;
  };
}) {
  return (
    <article className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 gap-4">
          <div className="flex size-[64px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
            <ItemIcon item={box} size={48} />
          </div>
          <div className="min-w-0">
            <span className="inline-flex rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
              {box.badge}
            </span>
            <h3 className="mt-3 whitespace-normal break-words text-[20px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{box.name}</h3>
            <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">{box.body}</p>
          </div>
        </div>
        <div className="min-w-0 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3 lg:w-[300px]">
          <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
            <ScrollText size={15} strokeWidth={2} />
            {labels.questTitle}
          </div>
          <h4 className="mt-3 break-words text-[15px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{box.quest.title}</h4>
          <dl className="mt-3 grid gap-2">
            <div>
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">{labels.questObjectiveLabel}</dt>
              <dd className="mt-1 text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{box.quest.objective}</dd>
              <dd className="mt-1 text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{box.quest.action}</dd>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1.5 text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
                NPC: {box.quest.npc}
              </div>
              <div className="rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1.5 text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
                Map: {box.quest.map}
              </div>
            </div>
            <div>
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">{labels.questRewardLabel}</dt>
              <dd className="mt-1 text-[12px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{box.quest.reward}</dd>
            </div>
          </dl>
        </div>
      </div>

      <p className="mt-4 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2 text-[12px] font-extrabold text-[color:var(--wiki-purple)]">
        {labels.boxesBody}
      </p>

      <div className="mt-5">
        <p className="mb-3 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-muted)]">
          {labels.classLabel} / {labels.gearLabel}
        </p>
        <GearSetGrid gear={box.gear} shellLabel={labels.shellLabel} />
      </div>

      {box.extras ? (
        <div className="mt-4 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <p className="mb-3 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">Accessories</p>
          <div className="grid gap-2 sm:grid-cols-3">
            {box.extras.map((item) => (
              <SmallItemCard key={item.name} item={item} />
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}

function ScalingSection({
  labels,
}: {
  labels: {
    scalingBody: string;
    rateLabel: string;
  };
}) {
  return (
    <section id="equipment-scaling" className="scroll-mt-28 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div>
          <p className="text-[14px] font-semibold leading-7 text-[color:var(--wiki-muted)]">{labels.scalingBody}</p>
          <p className="mt-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2 text-[13px] font-extrabold text-[color:var(--wiki-text)]">
            {EQUIPMENT_SCALING.formula}
          </p>
        </div>
        <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">Scaling cap</p>
          <p className="mt-1 text-[30px] font-extrabold leading-none text-[color:var(--wiki-purple)]">Lv. {EQUIPMENT_SCALING.capLevel}</p>
          <div className="mt-3 grid gap-2">
            {EQUIPMENT_SCALING.notes.map((note) => (
              <p key={note} className="text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{note}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-4">
        {EQUIPMENT_SCALING.classes.map((entry) => (
          <article key={entry.className} className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
            <h3 className="text-[15px] font-extrabold text-[color:var(--wiki-text)]">{entry.className}</h3>
            <div className="mt-3 grid gap-3 lg:grid-cols-3">
              {entry.equipment.map((equipment) => (
                <div key={equipment.item.name} className="min-w-0 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-[44px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
                      <ItemIcon item={equipment.item} size={34} />
                    </div>
                    <p className="min-w-0 break-words text-[13px] font-extrabold leading-4 text-[color:var(--wiki-text)]">{equipment.item.name}</p>
                  </div>
                  <p className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">{labels.rateLabel}</p>
                  <ul className="mt-2 grid gap-1.5">
                    {equipment.stats.map((stat) => (
                      <li key={stat} className="text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{stat}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TableOfContents({
  title,
  labels,
}: {
  title: string;
  labels: {
    boxes: string;
    scaling: string;
  };
}) {
  const items = [
    ["equipment-scaling", labels.scaling],
    ["level-boxes", labels.boxes],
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

export default async function LevelBoxesPage() {
  await requireServerAuth("/level-boxes");

  const t = await getTranslations("levelBoxesGuide");
  const wikiT = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(wikiT, "levelBoxes");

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

          <div className="mt-8">
            <SectionHeading icon={Gauge} title={t("scalingTitle")} />
            <div className="mt-4">
              <ScalingSection
                labels={{
                  scalingBody: t("scalingBody"),
                  rateLabel: t("rateLabel"),
                }}
              />
            </div>
          </div>

          <section id="level-boxes" className="mt-8 scroll-mt-28">
            <SectionHeading icon={Boxes} title={t("boxesTitle")} />
            <div className="mt-4 grid gap-5">
              {LEVEL_BOXES.map((box) => (
                <LevelBoxCard
                  key={box.name}
                  box={box}
                  labels={{
                    boxesBody: t("boxesBody"),
                    questTitle: t("questTitle"),
                    questObjectiveLabel: t("questObjectiveLabel"),
                    questRewardLabel: t("questRewardLabel"),
                    classLabel: t("classLabel"),
                    gearLabel: t("gearLabel"),
                    shellLabel: t("shellLabel"),
                  }}
                />
              ))}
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
            boxes: t("toc.boxes"),
            scaling: t("toc.scaling"),
          }}
        />
      </section>

      <Footer />
    </main>
  );
}
