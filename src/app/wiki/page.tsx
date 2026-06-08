import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  ChevronRight,
  Code2,
  LayoutDashboard,
  Settings,
  Sparkles,
  ScrollText,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { imgWheelBg } from "@/lib/assets";
import { requireServerAuth } from "@/lib/require-server-auth";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

/* Hallmark pre-emit critique: P4 H5 E4 S5 R4 V4 */

type WikiTranslator = (key: string) => string;

type FeatureCard = {
  title: string;
  body: string;
  icon: LucideIcon;
};

type GettingStartedStep = {
  number: string;
  title: string;
  body: string;
};

type TocItem = {
  label: string;
  href: string;
};

function buildFeatureCards(t: WikiTranslator): FeatureCard[] {
  return [
    {
      title: t("features.customizable.title"),
      body: t("features.customizable.body"),
      icon: Settings,
    },
    {
      title: t("features.modular.title"),
      body: t("features.modular.body"),
      icon: Box,
    },
    {
      title: t("features.dashboard.title"),
      body: t("features.dashboard.body"),
      icon: LayoutDashboard,
    },
    {
      title: t("features.developer.title"),
      body: t("features.developer.body"),
      icon: Code2,
    },
  ];
}

function buildGettingStartedSteps(t: WikiTranslator): GettingStartedStep[] {
  return [
    {
      number: "1",
      title: t("steps.install.title"),
      body: t("steps.install.body"),
    },
    {
      number: "2",
      title: t("steps.configure.title"),
      body: t("steps.configure.body"),
    },
    {
      number: "3",
      title: t("steps.explore.title"),
      body: t("steps.explore.body"),
    },
  ];
}

function buildTocItems(t: WikiTranslator): TocItem[] {
  return [
    { label: t("toc.whatIsArcane"), href: "#what-is-arcane" },
    { label: t("toc.keyFeatures"), href: "#key-features" },
    { label: t("toc.whatCanArcaneDo"), href: "#getting-started" },
    { label: t("toc.communitySupport"), href: "#community-support" },
  ];
}

function FeatureGrid({ features }: { features: FeatureCard[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {features.map((feature) => {
        const Icon = feature.icon;

        return (
          <article
            key={feature.title}
            className="grid min-h-[88px] grid-cols-[48px_minmax(0,1fr)] gap-4 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-5"
          >
            <div className="flex size-[38px] items-center justify-center rounded-md bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)]">
              <Icon size={25} strokeWidth={2.1} />
            </div>
            <div className="min-w-0">
              <h3 className="text-[15px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{feature.title}</h3>
              <p className="mt-2 text-[13px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{feature.body}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function GettingStartedList({ steps }: { steps: GettingStartedStep[] }) {
  return (
    <div className="overflow-hidden rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)]">
      {steps.map((step) => (
        <Link
          key={step.number}
          href="/wiki"
          className="grid min-h-[52px] grid-cols-[34px_minmax(0,1fr)_24px] items-center gap-3 border-b border-[color:var(--wiki-border-soft)] px-4 last:border-b-0 hover:bg-[color:var(--wiki-panel-strong)]"
        >
          <span className="flex size-[20px] items-center justify-center rounded-full bg-[color:var(--wiki-purple)] text-[12px] font-extrabold text-white">
            {step.number}
          </span>
          <span className="min-w-0">
            <span className="block text-[15px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{step.title}</span>
            <span className="block text-[12px] font-semibold leading-4 text-[color:var(--wiki-muted)]">{step.body}</span>
          </span>
          <ChevronRight size={19} strokeWidth={2} className="text-[color:var(--wiki-muted)]" />
        </Link>
      ))}
    </div>
  );
}

function WikiQuestCard({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action: string;
}) {
  return (
    <Link
      href="/quests"
      className="grid min-h-[92px] grid-cols-[48px_minmax(0,1fr)_24px] items-center gap-4 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 py-5 transition-colors hover:border-[color:var(--wiki-purple)] hover:bg-[color:var(--wiki-panel-strong)] sm:grid-cols-[56px_minmax(0,1fr)_24px] sm:px-5"
    >
      <span className="flex size-[42px] items-center justify-center rounded-md bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)]">
        <ScrollText size={24} strokeWidth={2.1} />
      </span>
      <span className="min-w-0">
        <span className="block text-[16px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{title}</span>
        <span className="mt-2 block text-[13px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{body}</span>
        <span className="mt-3 block text-[12px] font-extrabold text-[color:var(--wiki-purple)]">{action}</span>
      </span>
      <ChevronRight size={20} strokeWidth={2} className="text-[color:var(--wiki-muted)]" />
    </Link>
  );
}

function PageNavigation({
  previous,
  next,
  gettingStarted,
  installation,
}: {
  previous: string;
  next: string;
  gettingStarted: string;
  installation: string;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Link
        href="/wiki"
        className="flex min-h-[64px] items-center gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-5 transition-colors hover:border-[color:var(--wiki-purple)]"
      >
        <ArrowLeft size={16} strokeWidth={1.8} className="shrink-0 text-[color:var(--wiki-muted)]" />
        <span className="min-w-0">
          <span className="block text-[13px] font-semibold text-[color:var(--wiki-muted)]">{previous}</span>
          <span className="block text-[15px] font-extrabold text-[color:var(--wiki-text)]">{gettingStarted}</span>
        </span>
      </Link>

      <Link
        href="/wiki"
        className="flex min-h-[64px] items-center justify-end gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-5 text-right transition-colors hover:border-[color:var(--wiki-purple)]"
      >
        <span className="min-w-0">
          <span className="block text-[13px] font-semibold text-[color:var(--wiki-muted)]">{next}</span>
          <span className="block text-[15px] font-extrabold text-[color:var(--wiki-text)]">{installation}</span>
        </span>
        <ArrowRight size={16} strokeWidth={1.8} className="shrink-0 text-[color:var(--wiki-muted)]" />
      </Link>
    </div>
  );
}

function TableOfContents({ title, items }: { title: string; items: TocItem[] }) {
  return (
    <aside className="hidden xl:block xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-8">
      <div className="sticky top-[102px] pt-[2px]">
        <h2 className="mb-7 text-[12px] font-extrabold text-[color:var(--wiki-muted)]">{title}</h2>
        <nav className="space-y-6 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
          {items.map((item) => (
            <a key={item.href} href={item.href} className="block transition-colors hover:text-[color:var(--wiki-text)]">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}

export default async function WikiPage() {
  await requireServerAuth("/wiki");

  const t = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(t, "introduction");
  const featureCards = buildFeatureCards(t);
  const gettingStartedSteps = buildGettingStartedSteps(t);
  const tocItems = buildTocItems(t);

  return (
    <main
      className="min-h-screen overflow-x-clip bg-[#001030] bg-cover bg-top bg-no-repeat text-[color:var(--wiki-text)]"
      style={{ backgroundImage: `url(${imgWheelBg})` }}
    >
      <Navbar />

      <section className="mx-auto grid w-full max-w-[1396px] grid-cols-1 gap-6 px-4 pb-10 pt-20 sm:px-6 lg:grid-cols-[260px_minmax(0,680px)] lg:items-start lg:gap-10 lg:pb-[48px] lg:pt-[103px] xl:grid-cols-[260px_minmax(0,704px)_220px] xl:gap-12">
        <WikiSidebar
          sections={sidebarSections}
          searchPlaceholder={t("searchPlaceholder")}
          searchShortcut={t("searchShortcut")}
          changelogTitle={t("changelog.title")}
          changelogSubtitle={t("changelog.subtitle")}
        />

        <article className="min-w-0 lg:max-w-[568px]">
          <header>
            <h1 className="text-[30px] font-extrabold leading-[1.08] text-[color:var(--wiki-text)] sm:text-[40px]">
              {t("title")}
            </h1>
            <p className="mt-4 max-w-[575px] text-[16px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              {t("intro")} <strong className="font-extrabold text-[color:var(--wiki-text)]">{t("introStrong")}</strong>. {t("introSuffix")}
            </p>
          </header>

          <div className="mt-6 grid min-h-[112px] grid-cols-[48px_minmax(0,1fr)] items-center gap-4 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 py-5 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-6 sm:px-6">
            <div className="flex size-[44px] items-center justify-center rounded-full bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)] sm:size-[56px]">
              <Sparkles size={28} strokeWidth={2} className="sm:size-8" />
            </div>
            <p className="max-w-[480px] text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              {t("callout")}
            </p>
          </div>

          <section id="what-is-arcane" className="mt-7 scroll-mt-28">
            <h2 className="text-[22px] font-extrabold leading-7 text-[color:var(--wiki-text)]">{t("whatIsTitle")}</h2>
            <p className="mt-3 max-w-[590px] text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              {t("whatIsBody")}
            </p>
          </section>

          <div className="my-5 h-px bg-[color:var(--wiki-border-soft)]" />

          <section id="key-features" className="scroll-mt-28">
            <h2 className="mb-4 text-[22px] font-extrabold leading-7 text-[color:var(--wiki-text)]">{t("keyFeaturesTitle")}</h2>
            <FeatureGrid features={featureCards} />
          </section>

          <section id="getting-started" className="mt-6 scroll-mt-28">
            <h2 className="text-[22px] font-extrabold leading-7 text-[color:var(--wiki-text)]">{t("gettingStartedTitle")}</h2>
            <p className="mb-3 mt-1 text-[14px] font-semibold text-[color:var(--wiki-muted)]">
              {t("gettingStartedBody")}
            </p>
            <GettingStartedList steps={gettingStartedSteps} />
          </section>

          <section id="quest-library" className="mt-6 scroll-mt-28">
            <WikiQuestCard
              title={t("questsCard.title")}
              body={t("questsCard.body")}
              action={t("questsCard.action")}
            />
          </section>

          <section id="community-support" className="mt-3 scroll-mt-28">
            <PageNavigation
              previous={t("previous")}
              next={t("next")}
              gettingStarted={t("breadcrumbs.gettingStarted")}
              installation={t("sidebar.installation")}
            />
          </section>
        </article>

        <TableOfContents title={t("tocTitle")} items={tocItems} />
      </section>

      <Footer />
    </main>
  );
}
