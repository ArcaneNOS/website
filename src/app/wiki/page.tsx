import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  ChevronRight,
  CircleHelp,
  Code2,
  Cog,
  Database,
  Gauge,
  Home,
  KeyRound,
  LayoutDashboard,
  PackageOpen,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Webhook,
  Wrench,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

/* Hallmark pre-emit critique: P4 H5 E4 S5 R4 V4 */

type WikiTranslator = (key: string) => string;

type SidebarItem = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
};

type SidebarSection = {
  title: string;
  items: SidebarItem[];
};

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

function buildSidebarSections(t: WikiTranslator): SidebarSection[] {
  return [
    {
      title: t("sections.gettingStarted"),
      items: [
        { label: t("sidebar.introduction"), icon: Home, active: true },
        { label: t("sidebar.installation"), icon: PackageOpen },
        { label: t("sidebar.basicUsage"), icon: KeyRound },
        { label: t("sidebar.configuration"), icon: Cog },
        { label: t("sidebar.faq"), icon: CircleHelp },
      ],
    },
    {
      title: t("sections.features"),
      items: [
        { label: t("sidebar.overview"), icon: Sparkles },
        { label: t("sidebar.modules"), icon: Box },
        { label: t("sidebar.commands"), icon: TerminalSquare },
        { label: t("sidebar.permissions"), icon: ShieldCheck },
        { label: t("sidebar.webDashboard"), icon: LayoutDashboard },
      ],
    },
    {
      title: t("sections.developers"),
      items: [
        { label: t("sidebar.apiReference"), icon: Code2 },
        { label: t("sidebar.events"), icon: Gauge },
        { label: t("sidebar.hooks"), icon: Webhook },
        { label: t("sidebar.scripting"), icon: Wrench },
        { label: t("sidebar.database"), icon: Database },
      ],
    },
  ];
}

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

function SidebarLink({ item }: { item: SidebarItem }) {
  const Icon = item.icon;

  return (
    <Link
      href="/wiki"
      aria-current={item.active ? "page" : undefined}
      className={`group flex h-9 max-w-[235px] items-center gap-3 rounded-md px-4 text-[14px] font-semibold transition-colors ${
        item.active
          ? "border-l-2 border-[color:var(--wiki-purple)] bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-text)]"
          : "text-[color:var(--wiki-muted)] hover:bg-[color:var(--wiki-panel)] hover:text-[color:var(--wiki-text)]"
      }`}
    >
      <Icon
        size={15}
        strokeWidth={1.9}
        className={item.active ? "text-[color:var(--wiki-purple)]" : "text-[color:var(--wiki-faint)] group-hover:text-[color:var(--wiki-purple)]"}
      />
      <span>{item.label}</span>
    </Link>
  );
}

function WikiSidebar({
  sections,
  searchPlaceholder,
  searchShortcut,
  changelogTitle,
  changelogSubtitle,
}: {
  sections: SidebarSection[];
  searchPlaceholder: string;
  searchShortcut: string;
  changelogTitle: string;
  changelogSubtitle: string;
}) {
  return (
    <aside className="min-w-0 lg:border-r lg:border-[color:var(--wiki-border)] lg:pr-6">
      <div className="lg:sticky lg:top-[98px]">
        <label className="mb-7 flex h-[42px] max-w-[235px] items-center gap-3 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 text-[13px] text-[color:var(--wiki-muted)]">
          <Search size={18} strokeWidth={1.8} className="text-[color:var(--wiki-muted)]" />
          <span className="min-w-0 flex-1">{searchPlaceholder}</span>
          <kbd className="rounded bg-[color:var(--wiki-panel-strong)] px-2 py-1 text-[11px] font-semibold text-[color:var(--wiki-faint)]">
            {searchShortcut}
          </kbd>
        </label>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 px-4 text-[13px] font-extrabold text-[color:var(--wiki-muted)]">
                {section.title}
              </h2>
              <div className="space-y-1">
                {section.items.map((item) => (
                  <SidebarLink key={item.label} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <Link
          href="/wiki"
          className="mt-8 flex h-[61px] max-w-[235px] items-center justify-between rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 transition-colors hover:border-[color:var(--wiki-purple)]"
        >
          <span className="flex items-center gap-3">
            <span className="flex size-[20px] items-center justify-center rounded-[5px] bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)]">
              <PackageOpen size={14} strokeWidth={2} />
            </span>
            <span className="flex flex-col">
              <span className="text-[13px] font-extrabold text-[color:var(--wiki-text)]">{changelogTitle}</span>
              <span className="text-[12px] font-semibold text-[color:var(--wiki-faint)]">{changelogSubtitle}</span>
            </span>
          </span>
          <ChevronRight size={17} strokeWidth={1.9} className="text-[color:var(--wiki-muted)]" />
        </Link>
      </div>
    </aside>
  );
}

function Breadcrumbs({
  label,
  gettingStarted,
  introduction,
}: {
  label: string;
  gettingStarted: string;
  introduction: string;
}) {
  return (
    <nav className="mb-6 flex flex-wrap items-center gap-3 text-[13px] font-semibold text-[color:var(--wiki-faint)]" aria-label={label}>
      <Home size={15} fill="currentColor" strokeWidth={0} className="text-[color:var(--wiki-text)]" />
      <ChevronRight size={14} />
      <Link href="/wiki" className="hover:text-[color:var(--wiki-text)]">
        {gettingStarted}
      </Link>
      <ChevronRight size={14} />
      <span className="text-[color:var(--wiki-text)]">{introduction}</span>
    </nav>
  );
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
        <ArrowLeft size={16} strokeWidth={1.8} className="text-[color:var(--wiki-muted)]" />
        <span>
          <span className="block text-[13px] font-semibold text-[color:var(--wiki-muted)]">{previous}</span>
          <span className="block text-[15px] font-extrabold text-[color:var(--wiki-text)]">{gettingStarted}</span>
        </span>
      </Link>

      <Link
        href="/wiki"
        className="flex min-h-[64px] items-center justify-end gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-5 text-right transition-colors hover:border-[color:var(--wiki-purple)]"
      >
        <span>
          <span className="block text-[13px] font-semibold text-[color:var(--wiki-muted)]">{next}</span>
          <span className="block text-[15px] font-extrabold text-[color:var(--wiki-text)]">{installation}</span>
        </span>
        <ArrowRight size={16} strokeWidth={1.8} className="text-[color:var(--wiki-muted)]" />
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
  const t = await getTranslations("wiki");
  const sidebarSections = buildSidebarSections(t);
  const featureCards = buildFeatureCards(t);
  const gettingStartedSteps = buildGettingStartedSteps(t);
  const tocItems = buildTocItems(t);

  return (
    <main className="min-h-screen overflow-x-clip bg-[color:var(--wiki-bg)] text-[color:var(--wiki-text)]">
      <Navbar />

      <section className="mx-auto grid w-full max-w-[1396px] grid-cols-1 gap-8 px-5 pb-12 pt-[88px] sm:px-8 lg:grid-cols-[260px_minmax(0,680px)] lg:gap-10 lg:pb-[48px] lg:pt-[103px] xl:grid-cols-[260px_minmax(0,704px)_220px] xl:gap-12">
        <WikiSidebar
          sections={sidebarSections}
          searchPlaceholder={t("searchPlaceholder")}
          searchShortcut={t("searchShortcut")}
          changelogTitle={t("changelog.title")}
          changelogSubtitle={t("changelog.subtitle")}
        />

        <article className="min-w-0 lg:max-w-[568px]">
          <Breadcrumbs label={t("breadcrumbLabel")} gettingStarted={t("breadcrumbs.gettingStarted")} introduction={t("breadcrumbs.introduction")} />

          <header>
            <h1 className="text-[36px] font-extrabold leading-[1.08] text-[color:var(--wiki-text)] sm:text-[40px]">
              {t("title")}
            </h1>
            <p className="mt-4 max-w-[575px] text-[16px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              {t("intro")} <strong className="font-extrabold text-[color:var(--wiki-text)]">{t("introStrong")}</strong>. {t("introSuffix")}
            </p>
          </header>

          <div className="mt-6 grid min-h-[112px] grid-cols-[64px_minmax(0,1fr)] items-center gap-6 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-6 py-5">
            <div className="flex size-[56px] items-center justify-center rounded-full bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)]">
              <Sparkles size={32} strokeWidth={2} />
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
