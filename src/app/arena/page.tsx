import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import { Clock3, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { WikiBackLink } from "@/components/wiki/wiki-back-link";
import { WikiPageHeader } from "@/components/wiki/wiki-page-header";
import { WikiPageShell } from "@/components/wiki/wiki-page-shell";
import { WikiSectionHeading } from "@/components/wiki/wiki-section-heading";
import { WikiToc } from "@/components/wiki/wiki-toc";
import { requireServerAuth } from "@/lib/require-server-auth";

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
    return "border-emerald-400/25 bg-emerald-400/10 text-emerald-200";
  }

  if (tone === "blocked") {
    return "border-rose-400/25 bg-rose-400/10 text-rose-200";
  }

  return "border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] text-[color:var(--wiki-muted)]";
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
    <li className={`flex min-w-0 gap-3 rounded-md border px-3 py-3 ${getRuleToneClass(rule.tone)}`}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[color:var(--wiki-accent-soft)] text-[color:var(--wiki-accent)]">
        <Icon size={17} strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">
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
          <span className="inline-flex rounded-md bg-[color:var(--wiki-accent-soft)] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-accent)]">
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

      <ul className="mt-5 grid gap-3 lg:grid-cols-2">
        {arena.rules.map((rule) => (
          <ArenaRuleRow key={`${arena.id}-${rule.labelKey}-${rule.bodyKey}`} rule={rule} t={t} />
        ))}
      </ul>
    </article>
  );
}

export default async function ArenaPage() {
  await requireServerAuth("/arena");

  const t = await getTranslations("arenaGuide");
  const wikiT = await getTranslations("wiki");
  const tocItems = [
    { label: t("toc.arenaTypes"), href: "#arena-types" },
    ...ARENA_TYPES.map((arena) => ({
      label: t(arena.titleKey),
      href: `#${arena.id}-arena`,
    })),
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

      <WikiBackLink label={t("backLabel")} title={wikiT("title")} />
    </WikiPageShell>
  );
}
