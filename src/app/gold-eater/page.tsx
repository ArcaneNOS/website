import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import { ChevronRight, Coins, Crown, Gauge, Gift, ShieldCheck, Sparkles, Swords } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { imgWheelBg } from "@/lib/assets";
import { requireServerAuth } from "@/lib/require-server-auth";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

type GoldEaterRewardTier = "Normal" | "Semi Jackpot" | "Jackpot";

type GoldEaterReward = {
  itemVnum: number;
  amount: number;
  name: string;
  tier: GoldEaterRewardTier;
  chance: string;
  imageUrl?: string;
  fallbackIcon?: LucideIcon;
};

type CrusaderEffect = {
  title: string;
  body: string;
  icon: LucideIcon;
  imageUrl?: string;
};

const GOLD_EATER_RULES = {
  spinGoldCost: "1,000,000",
  jackpotChance: "0.5%",
  normalRewardCount: "18",
  semiJackpotCount: "3",
  jackpotCount: "1",
};

const GOLD_EATER_REWARDS: GoldEaterReward[] = [
  { itemVnum: 2330, amount: 10, name: "Tiny Lump of Gold", tier: "Normal", chance: "10.41%", imageUrl: "/assets/img/items/2644.webp" },
  { itemVnum: 2331, amount: 6, name: "Small Lump of Gold", tier: "Normal", chance: "9.54%", imageUrl: "/assets/img/items/2645.webp" },
  { itemVnum: 2332, amount: 3, name: "Large Lump of Gold", tier: "Normal", chance: "7.81%", imageUrl: "/assets/img/items/2646.webp" },
  { itemVnum: 2333, amount: 1, name: "Giant Lump of Gold", tier: "Normal", chance: "4.77%", imageUrl: "/assets/img/items/2647.webp" },
  { itemVnum: 5880, amount: 15, name: "Holy Blood", tier: "Normal", chance: "7.37%", imageUrl: "/assets/img/items/2742.webp" },
  { itemVnum: 2805, amount: 10, name: "Crystal of Balance", tier: "Normal", chance: "6.07%", imageUrl: "/assets/img/items/2755.webp" },
  { itemVnum: 2806, amount: 10, name: "Relic of the First Tribes", tier: "Normal", chance: "6.07%", imageUrl: "/assets/img/items/2733.webp" },
  { itemVnum: 2807, amount: 3, name: "Intact Relic of the First Tribes", tier: "Normal", chance: "4.77%", imageUrl: "/assets/img/items/2752.webp" },
  { itemVnum: 2812, amount: 30, name: "Intact Orichalcum", tier: "Normal", chance: "5.64%", imageUrl: "/assets/img/items/2753.webp" },
  { itemVnum: 1218, amount: 1, name: "Equipment Protection Scroll", tier: "Normal", chance: "3.90%", imageUrl: "/assets/img/items/1218.webp" },
  { itemVnum: 1219, amount: 1, name: "Release Scroll", tier: "Normal", chance: "3.90%", imageUrl: "/assets/img/items/1219.webp" },
  { itemVnum: 1363, amount: 1, name: "Lower SP Protection Scroll", tier: "Normal", chance: "3.04%", imageUrl: "/assets/img/items/1363.webp" },
  { itemVnum: 1364, amount: 1, name: "Higher SP Protection Scroll", tier: "Normal", chance: "3.04%", imageUrl: "/assets/img/items/1364.webp" },
  { itemVnum: 284, amount: 1, name: "Amulet of Reinforcement", tier: "Normal", chance: "2.60%", imageUrl: "/assets/img/items/9002.webp" },
  { itemVnum: 1904, amount: 3, name: "Tarot Card Game", tier: "Normal", chance: "4.34%", imageUrl: "/assets/img/items/1841.webp" },
  { itemVnum: 2815, amount: 10, name: "Soul of Innocence", tier: "Normal", chance: "4.34%", imageUrl: "/assets/img/items/2743.webp" },
  { itemVnum: 2158, amount: 2, name: "Gourmet Pet Food", tier: "Normal", chance: "4.34%", imageUrl: "/assets/img/items/2158.webp" },
  { itemVnum: 2159, amount: 2, name: "Partner Medicine", tier: "Normal", chance: "4.34%", imageUrl: "/assets/img/items/2159.webp" },
  { itemVnum: 2339, amount: 1, name: "Flame Crystal", tier: "Semi Jackpot", chance: "1.04%", imageUrl: "/assets/img/items/2339.webp" },
  { itemVnum: 30019, amount: 1, name: "Skull Emote Unlock Token", tier: "Semi Jackpot", chance: "1.13%", imageUrl: "/assets/img/items/9003.webp" },
  { itemVnum: 1365, amount: 1, name: "Soul Revival Stone", tier: "Semi Jackpot", chance: "1.04%", imageUrl: "/assets/img/items/1365.webp" },
  { itemVnum: 30018, amount: 1, name: "Seina Reiya Partner Bead", tier: "Jackpot", chance: "0.50%", imageUrl: "/assets/img/items/9001.webp" },
];

const GOLD_EATER_TIER_ORDER: GoldEaterRewardTier[] = ["Normal", "Semi Jackpot", "Jackpot"];

const CRUSADER_EFFECTS: CrusaderEffect[] = [
  {
    title: "When attack",
    body: "Has a 3% probability of causing the listed effect whenever attacking.",
    icon: Swords,
    imageUrl: "/assets/wiki/gold-eater/crusader-effect.png",
  },
  {
    title: "When defend",
    body: "There is a 50% chance that damage from all attacks is reduced by 80%.",
    icon: ShieldCheck,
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

function RuleCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <article className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)]">
          <Icon size={18} strokeWidth={2} />
        </span>
        <span className="min-w-0">
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">{label}</span>
          <span className="mt-1 block text-[18px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{value}</span>
        </span>
      </div>
    </article>
  );
}

function RewardIcon({ reward }: { reward: GoldEaterReward }) {
  if (reward.imageUrl) {
    return (
      <Image
        src={reward.imageUrl}
        alt={reward.name}
        width={42}
        height={42}
        unoptimized
        className="size-[42px] object-contain [image-rendering:pixelated]"
      />
    );
  }

  const FallbackIcon = reward.fallbackIcon ?? Gift;

  return <FallbackIcon size={22} strokeWidth={2} />;
}

function RewardCard({
  reward,
  labels,
}: {
  reward: GoldEaterReward;
  labels: {
    amountLabel: string;
    chanceLabel: string;
  };
}) {
  return (
    <article className="flex min-h-[86px] min-w-0 gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-3">
      <div className="flex size-[52px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] text-[color:var(--wiki-purple)]">
        <RewardIcon reward={reward} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="whitespace-normal break-words text-[13px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{reward.name}</h3>
        <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-[color:var(--wiki-muted)]">
          <span className="rounded-md bg-[color:var(--wiki-purple-soft)] px-2 py-1 font-extrabold text-[color:var(--wiki-purple)]">
            {labels.amountLabel}: x{reward.amount}
          </span>
          <span className="rounded-md bg-[color:var(--wiki-panel-strong)] px-2 py-1">
            {labels.chanceLabel}: {reward.chance}
          </span>
        </div>
      </div>
    </article>
  );
}

function RewardTierSection({
  tier,
  rewards,
  labels,
}: {
  tier: GoldEaterRewardTier;
  rewards: GoldEaterReward[];
  labels: Parameters<typeof RewardCard>[0]["labels"];
}) {
  return (
    <section className="scroll-mt-28">
      <h3 className="text-[18px] font-extrabold leading-tight text-[color:var(--wiki-text)]">{tier}</h3>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        {rewards.map((reward) => (
          <RewardCard key={reward.itemVnum} reward={reward} labels={labels} />
        ))}
      </div>
    </section>
  );
}

function EffectCard({ effect }: { effect: CrusaderEffect }) {
  const Icon = effect.icon;

  return (
    <article className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-4">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)]">
          {effect.imageUrl ? (
            <Image
              src={effect.imageUrl}
              alt={effect.title}
              width={34}
              height={34}
              unoptimized
              className="size-[34px] object-contain [image-rendering:pixelated]"
            />
          ) : (
            <Icon size={20} strokeWidth={2} />
          )}
        </div>
        <div className="min-w-0">
          <h3 className="text-[15px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{effect.title}</h3>
          <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">{effect.body}</p>
        </div>
      </div>
    </article>
  );
}

function TableOfContents({
  title,
  labels,
}: {
  title: string;
  labels: {
    wheel: string;
    rewards: string;
    partner: string;
  };
}) {
  return (
    <aside className="hidden xl:block xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-8">
      <div className="sticky top-[102px] pt-[2px]">
        <h2 className="mb-7 text-[12px] font-extrabold text-[color:var(--wiki-muted)]">{title}</h2>
        <nav className="space-y-6 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
          <a href="#wheel-rules" className="block transition-colors hover:text-[color:var(--wiki-text)]">
            {labels.wheel}
          </a>
          <a href="#reward-table" className="block transition-colors hover:text-[color:var(--wiki-text)]">
            {labels.rewards}
          </a>
          <a href="#crusader-partner" className="block transition-colors hover:text-[color:var(--wiki-text)]">
            {labels.partner}
          </a>
        </nav>
      </div>
    </aside>
  );
}

export default async function GoldEaterPage() {
  await requireServerAuth("/gold-eater");

  const t = await getTranslations("goldEaterGuide");
  const wikiT = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(wikiT, "goldEater");
  const rewardLabels = {
    amountLabel: t("amountLabel"),
    chanceLabel: t("chanceLabel"),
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

          <section id="wheel-rules" className="mt-8 scroll-mt-28 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] p-4 sm:p-5">
            <SectionHeading icon={Gauge} title={t("wheelTitle")} />
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <RuleCard icon={Coins} label={t("spinCostLabel")} value={GOLD_EATER_RULES.spinGoldCost} />
              <RuleCard icon={Crown} label={t("jackpotChanceLabel")} value={GOLD_EATER_RULES.jackpotChance} />
              <RuleCard icon={Sparkles} label={t("normalRewardsLabel")} value={GOLD_EATER_RULES.normalRewardCount} />
              <RuleCard icon={Gift} label={t("semiJackpotLabel")} value={GOLD_EATER_RULES.semiJackpotCount} />
              <RuleCard icon={Crown} label={t("jackpotLabel")} value={GOLD_EATER_RULES.jackpotCount} />
            </div>
          </section>

          <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

          <section id="reward-table" className="scroll-mt-28">
            <SectionHeading icon={Gift} title={t("rewardsTitle")} />
            <div className="mt-5 grid gap-7">
              {GOLD_EATER_TIER_ORDER.map((tier) => (
                <RewardTierSection
                  key={tier}
                  tier={tier}
                  rewards={GOLD_EATER_REWARDS.filter((reward) => reward.tier === tier)}
                  labels={rewardLabels}
                />
              ))}
            </div>
          </section>

          <section id="crusader-partner" className="mt-8 scroll-mt-28 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_170px] lg:items-center">
              <div className="min-w-0">
                <SectionHeading icon={Sparkles} title={t("partnerTitle")} />
                <h2 className="mt-4 text-[24px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
                  Crusader Partner
                </h2>
                <p className="mt-2 max-w-[620px] text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
                  {t("partnerBody")}
                </p>
                <div className="mt-4 inline-flex items-center gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2">
                  <Image
                    src="/assets/wiki/gold-eater/crusader-icon.png"
                    alt="Seina Reiya Partner Bead"
                    width={34}
                    height={34}
                    unoptimized
                    className="size-[34px] object-contain [image-rendering:pixelated]"
                  />
                  <span className="text-[13px] font-extrabold text-[color:var(--wiki-text)]">Seina Reiya Partner Bead</span>
                </div>
              </div>

              <div className="flex min-h-[168px] items-end justify-center overflow-hidden rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-4">
                <Image
                  src="/assets/wiki/gold-eater/crusader-partner.png"
                  alt="Crusader Partner"
                  width={134}
                  height={128}
                  unoptimized
                  className="h-[128px] w-auto object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.4)]"
                />
              </div>
            </div>

            <div className="mt-5 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
              <SectionHeading icon={ShieldCheck} title={t("effectsTitle")} />
              <p className="mt-3 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
                Take statistics from Leona.
              </p>
              <div className="mt-4 grid gap-3 lg:grid-cols-2">
                {CRUSADER_EFFECTS.map((effect) => (
                  <EffectCard key={effect.title} effect={effect} />
                ))}
              </div>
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
            wheel: t("toc.wheel"),
            rewards: t("toc.rewards"),
            partner: t("toc.partner"),
          }}
        />
      </section>

      <Footer />
    </main>
  );
}
