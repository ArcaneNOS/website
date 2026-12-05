import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/arena");

import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import { Clock3, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { WikiBackLink } from "@/features/wiki/components/wiki-back-link";
import { WikiDataTable } from "@/features/wiki/components/wiki-data-table";
import { WikiPageHeader } from "@/features/wiki/components/wiki-page-header";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiSectionHeading } from "@/features/wiki/components/wiki-section-heading";
import { WikiToc } from "@/features/wiki/components/wiki-toc";
import { ARENA_TALENTS } from "@/features/wiki/data/wiki-live-content";

type ArenaRule = {
  icon: LucideIcon;
  labelKey: string;
  bodyKey: string;
  tone?: "default" | "allowed" | "blocked";
};

type ArenaType = {
  id: "normal" | "glory" | "family";
  titleKey: string;
  summaryKey: string;
  rules: ArenaRule[];
};

const ARENA_TYPES: ArenaType[] = [
  {
    id: "normal",
    titleKey: "normalTitle",
    summaryKey: "normalSummary",
    rules: [
      { icon: Clock3, labelKey: "cooldownLabel", bodyKey: "normalCooldown" },
      { icon: Sparkles, labelKey: "entryLabel", bodyKey: "normalEntry" },
      { icon: UsersRound, labelKey: "petsLabel", bodyKey: "normalPets" },
      { icon: ShieldCheck, labelKey: "damageReductionLabel", bodyKey: "normalDamageReduction", tone: "blocked" },
    ],
  },
  {
    id: "glory",
    titleKey: "gloryTitle",
    summaryKey: "glorySummary",
    rules: [
      { icon: ShieldCheck, labelKey: "officialRulesLabel", bodyKey: "gloryOfficial", tone: "allowed" },
      { icon: ShieldCheck, labelKey: "damageReductionLabel", bodyKey: "gloryDamageReduction", tone: "blocked" },
      { icon: UsersRound, labelKey: "partyLabel", bodyKey: "gloryParty", tone: "allowed" },
    ],
  },
  {
    id: "family",
    titleKey: "familyTitle",
    summaryKey: "familySummary",
    rules: [
      { icon: ShieldCheck, labelKey: "officialRulesLabel", bodyKey: "familyOfficial", tone: "allowed" },
      { icon: UsersRound, labelKey: "familyLabel", bodyKey: "familyRestriction", tone: "allowed" },
      { icon: UsersRound, labelKey: "partyLabel", bodyKey: "familyParty", tone: "blocked" },
    ],
  },
];

function getRuleToneClass(tone: ArenaRule["tone"]) {
  if (tone === "allowed") {
    return "text-emerald-200";
  }

  if (tone === "blocked") {
    return "text-rose-200";
  }

  return "text-[color:var(--wiki-muted)]";
}

function ArenaRuleRow({
  rule,
  t,
}: {
  rule: ArenaRule;
  t: (key: string) => string;
}) {
  const Icon = rule.icon;

  return (
    <li className={`flex min-w-0 gap-3 border-b border-[color:var(--wiki-border-soft)] px-1 py-4 last:border-b-0 ${getRuleToneClass(rule.tone)}`}>
      <span className="flex size-8 shrink-0 items-center justify-center text-[color:var(--wiki-accent)]">
        <Icon size={17} strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-extrabold uppercase text-[color:var(--wiki-faint)]">
          {t(rule.labelKey)}
        </span>
        <span className="mt-1 block whitespace-normal break-words text-[13px] font-semibold leading-5">
          {t(rule.bodyKey)}
        </span>
      </span>
    </li>
  );
}

function ArenaTypeCard({
  arena,
  t,
}: {
  arena: ArenaType;
  t: (key: string) => string;
}) {
  return (
    <article
      id={`${arena.id}-arena`}
      className="scroll-mt-28 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <span className="inline-flex rounded-md bg-[color:var(--wiki-accent-soft)] px-2.5 py-1 text-[11px] font-extrabold uppercase text-[color:var(--wiki-accent)]">
            {t("arenaTypeLabel")}
          </span>
          <h2 className="mt-3 whitespace-normal break-words text-[25px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
            {t(arena.titleKey)}
          </h2>
        </div>
      </div>

      <p className="mt-3 max-w-[760px] text-[14px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
        {t(arena.summaryKey)}
      </p>

      <ul className="mt-5 grid border-y border-[color:var(--wiki-border)] lg:grid-cols-2 lg:[&>li:nth-child(odd)]:border-r">
        {arena.rules.map((rule) => (
          <ArenaRuleRow key={`${arena.id}-${rule.labelKey}-${rule.bodyKey}`} rule={rule} t={t} />
        ))}
      </ul>
    </article>
  );
}

export default async function ArenaPage() {
  const t = await getTranslations("arenaGuide");
  const wikiT = await getTranslations("wiki");
  const tocItems = [
    { label: t("toc.arenaTypes"), href: "#arena-types" },
    ...ARENA_TYPES.map((arena) => ({
      label: t(arena.titleKey),
      href: `#${arena.id}-arena`,
    })),
    { label: "Arena of Talents", href: "#arena-of-talents" },
    { label: "Rewards", href: "#talent-rewards" },
    { label: "Crafting", href: "#talent-crafting" },
  ];

  return (
    <WikiPageShell
      activeItem="arena"
      aside={<WikiToc title={wikiT("tocTitle")} items={tocItems} />}
    >
      <WikiPageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        subtitleMaxWidthClassName="max-w-[720px]"
      />

      <section id="arena-types" className="mt-8 scroll-mt-28">
        <WikiSectionHeading icon={ShieldCheck} title={t("rulesTitle")} />
        <div className="mt-4 grid gap-5">
          {ARENA_TYPES.map((arena) => (
            <ArenaTypeCard key={arena.id} arena={arena} t={t} />
          ))}
        </div>
      </section>

      <section id="arena-of-talents" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={UsersRound} title="Arena of Talents" />
        <dl className="mt-4 grid border-y border-[color:var(--wiki-border)] sm:grid-cols-2">
          {[
            ["Schedule", ARENA_TALENTS.schedule],
            ["1v1 minimum", ARENA_TALENTS.minimum1v1],
            ["Daily 1v1 limit", ARENA_TALENTS.daily1v1Limit],
            ["Match format", ARENA_TALENTS.format],
            ["Match bands", ARENA_TALENTS.matchBands],
            ["Balance rule", ARENA_TALENTS.balanceRule],
            ["Leaving penalty", ARENA_TALENTS.leavingPenalty],
            ["Rating tiers", ARENA_TALENTS.ratings.join("; ")],
          ].map(([label, value]) => <div key={label} className="border-b border-[color:var(--wiki-border-soft)] px-4 py-4 sm:odd:border-r"><dt className="text-[11px] font-bold uppercase text-[color:var(--wiki-faint)]">{label}</dt><dd className="mt-1 text-[13px] leading-5 text-[color:var(--wiki-text)]">{value}</dd></div>)}
        </dl>
      </section>

      <section id="talent-rewards" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={Sparkles} title="Arena of Talents rewards" />
        <div className="mt-4 grid gap-5">
          <WikiDataTable columns={["Result", "Reward"]} rows={ARENA_TALENTS.rewards.map((row) => [...row])} />
          <WikiDataTable columns={["Chest", "Contents"]} rows={ARENA_TALENTS.boxes.map((row) => [...row])} />
        </div>
      </section>

      <section id="talent-crafting" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={ShieldCheck} title="Arena crafting" />
        <p className="mt-3 text-[13px] leading-6 text-[color:var(--wiki-muted)]">Craft at Steve Stuff / Arena Accessories (NPC 17186) on map 2006, position X 38 / Y 46.</p>
        <div className="mt-4"><WikiDataTable columns={["Cost", "Crafted reward"]} rows={ARENA_TALENTS.crafts.map((row) => [...row])} /></div>
      </section>

      <WikiBackLink label={t("backLabel")} title={wikiT("title")} />
    </WikiPageShell>
  );
}
