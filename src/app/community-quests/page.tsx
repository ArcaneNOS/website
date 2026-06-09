import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import { CalendarDays, ChevronRight, Gift, MonitorCheck, ScrollText, ShieldCheck, Swords, Trophy, UsersRound } from "lucide-react";
import { WikiPageShell } from "@/components/wiki/wiki-page-shell";
import { WikiToc } from "@/components/wiki/wiki-toc";
import { requireServerAuth } from "@/lib/require-server-auth";

type CommunityQuestGoal = {
  title: string;
  target: string;
  reward: string;
  icon: LucideIcon;
};

type CommunityQuestRule = {
  title: string;
  body: string;
  icon: LucideIcon;
};

const communityQuestGoals: CommunityQuestGoal[] = [
  {
    title: "Kill Monsters",
    target: "10,000",
    reward: "10% EXP boost",
    icon: Swords,
  },
  {
    title: "Complete Quests",
    target: "100",
    reward: "Global 5% chance of double drop",
    icon: ScrollText,
  },
  {
    title: "Complete Raids",
    target: "100",
    reward: "Global 5% chance of double box",
    icon: Trophy,
  },
];

const communityQuestRules: CommunityQuestRule[] = [
  {
    title: "Contributor tracking",
    body: "Players must contribute at least 3% of the total target to be recorded, even when the global quest is already complete.",
    icon: UsersRound,
  },
  {
    title: "Next-day buffs",
    body: "All recorded contributors receive the buff the next day.",
    icon: CalendarDays,
  },
  {
    title: "No contribution, no buff",
    body: "Players who do not contribute never receive the buff.",
    icon: ShieldCheck,
  },
];

const communityQuestButtonImage = "/assets/wiki/community-quests-button.png";

function SectionHeading({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-accent)]">
      <Icon size={16} strokeWidth={2} />
      {title}
    </div>
  );
}

function GoalCard({
  goal,
  labels,
}: {
  goal: CommunityQuestGoal;
  labels: {
    targetLabel: string;
    rewardLabel: string;
  };
}) {
  const Icon = goal.icon;

  return (
    <article className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="flex min-w-0 items-start gap-4">
        <div className="flex size-[54px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] text-[color:var(--wiki-accent)]">
          <Icon size={25} strokeWidth={2.1} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[20px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{goal.title}</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">
                {labels.targetLabel}
              </p>
              <p className="mt-1 text-[22px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{goal.target}</p>
            </div>
            <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">
                {labels.rewardLabel}
              </p>
              <p className="mt-1 whitespace-normal break-words text-[14px] font-extrabold leading-5 text-[color:var(--wiki-text)]">
                {goal.reward}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function RuleCard({ rule }: { rule: CommunityQuestRule }) {
  const Icon = rule.icon;

  return (
    <article className="flex min-h-[92px] min-w-0 gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-4">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-[color:var(--wiki-accent-soft)] text-[color:var(--wiki-accent)]">
        <Icon size={20} strokeWidth={2} />
      </div>
      <div className="min-w-0">
        <h3 className="text-[15px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{rule.title}</h3>
        <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">{rule.body}</p>
      </div>
    </article>
  );
}

export default async function CommunityQuestsPage() {
  await requireServerAuth("/community-quests");

  const t = await getTranslations("communityQuestsGuide");
  const wikiT = await getTranslations("wiki");

  const tocItems = [
    { label: t("toc.goals"), href: "#global-goals" },
    { label: t("toc.interface"), href: "#progress-window" },
    { label: t("toc.contribution"), href: "#contribution-rules" },
  ];

  return (
    <WikiPageShell
      activeItem="communityQuests"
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

      <section id="global-goals" className="mt-8 scroll-mt-28">
        <SectionHeading icon={Gift} title={t("goalsTitle")} />
        <div className="mt-4 grid gap-4">
          {communityQuestGoals.map((goal) => (
            <GoalCard
              key={goal.title}
              goal={goal}
              labels={{
                targetLabel: t("targetLabel"),
                rewardLabel: t("rewardLabel"),
              }}
            />
          ))}
        </div>
      </section>

      <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

      <section id="progress-window" className="scroll-mt-28 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_160px] lg:items-center">
          <div className="min-w-0">
            <SectionHeading icon={MonitorCheck} title={t("interfaceTitle")} />
            <h2 className="mt-4 text-[22px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
              {t("interfaceHeading")}
            </h2>
            <p className="mt-3 max-w-[620px] text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
              {t("interfaceBody")}
            </p>
          </div>

          <div className="flex flex-col items-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-4">
            <Image
              src={communityQuestButtonImage}
              alt={t("buttonBaseAlt")}
              width={36}
              height={36}
              unoptimized
              className="size-9 object-contain [image-rendering:pixelated]"
            />
            <p className="mt-3 text-center text-[11px] font-semibold leading-4 text-[color:var(--wiki-faint)]">
              {t("buttonBaseCaption")}
            </p>
          </div>
        </div>
      </section>

      <section id="contribution-rules" className="mt-8 scroll-mt-28">
        <SectionHeading icon={UsersRound} title={t("contributionTitle")} />
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          {communityQuestRules.map((rule) => (
            <RuleCard key={rule.title} rule={rule} />
          ))}
        </div>
      </section>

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
