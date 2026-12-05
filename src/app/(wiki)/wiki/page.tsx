import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/wiki");

import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowRight, BookOpenText, Clock3, Gauge, ShieldCheck, Sparkles } from "lucide-react";
import { WikiItemIcon } from "@/features/wiki/components/wiki-data-table";
import { WikiGuideGrid } from "@/features/wiki/components/wiki-guide-grid";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiToc, type WikiTocItem } from "@/features/wiki/components/wiki-toc";
import { WIKI_EVENTS } from "@/features/wiki/data/wiki-live-content";
import { SUPPORT_URL } from "@/lib/social-links";
import { buildWikiSidebarSections } from "@/features/wiki/wiki-sidebar-sections";

type WikiTranslator = (key: string) => string;

function buildTocItems(t: WikiTranslator): WikiTocItem[] {
  return [
    { label: t("toc.startRoute"), href: "#start-route" },
    { label: "Live values", href: "#live-values" },
    { label: "Current events", href: "#current-events" },
    { label: t("toc.guides"), href: "#guides" },
    { label: t("toc.whatIsArcane"), href: "#what-is-arcane" },
  ];
}

const START_LINKS = [
  { href: "/server-differences", titleKey: "startRouteSteps.threeTitle", bodyKey: "startRouteSteps.threeBody", icon: ShieldCheck },
  { href: "/progression", titleKey: "startRouteSteps.twoTitle", bodyKey: "startRouteSteps.twoBody", icon: Gauge },
  { href: "/starter-packs", titleKey: "startRouteSteps.oneTitle", bodyKey: "startRouteSteps.oneBody", icon: BookOpenText },
] as const;

const LIVE_VALUES = [
  { label: "Combat EXP", value: "x5", note: "Normal monster and combat experience" },
  { label: "Job EXP", value: "x7.2", note: "Base job and Specialist progression" },
  { label: "Raw gold", value: "51%", note: "Eligible monster chance with doubled amounts" },
  { label: "Land of Death", value: "24/7", note: "Always open, with no Dark Horn phase" },
] as const;

export default async function WikiPage() {
  const t = await getTranslations("wiki");
  const guideSections = buildWikiSidebarSections(t, "introduction")
    .map((section) => ({ ...section, items: section.items.filter((item) => item.href && !item.active) }))
    .filter((section) => section.items.length > 0);

  return (
    <WikiPageShell
      activeItem="introduction"
      aside={<WikiToc title={t("tocTitle")} items={buildTocItems(t)} />}
    >
      <div className="min-w-0">
        <header className="grid min-w-0 gap-7 border-b border-[color:var(--wiki-border)] pb-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:items-end">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase text-[color:var(--wiki-accent)] before:block before:h-px before:w-5 before:bg-[color:var(--wiki-accent)]">Live server field guide</p>
            <h1 className="mt-3 text-[38px] font-semibold leading-[1.04] text-[color:var(--wiki-text)] sm:text-[48px]">{t("title")}</h1>
            <p className="mt-5 max-w-[760px] text-[14px] leading-7 text-[color:var(--wiki-muted)] sm:text-[15px]">{t("intro")} <strong className="font-bold text-[color:var(--wiki-link)]">{t("introStrong")}</strong>. {t("introSuffix")}</p>
          </div>
          <aside className="border-l-2 border-[color:var(--wiki-success)] bg-[color:var(--wiki-panel)] px-4 py-4">
            <p className="text-[10px] font-bold uppercase text-[color:var(--wiki-success)]">Current information</p>
            <p className="mt-2 text-[12px] leading-5 text-[color:var(--wiki-muted)]">Built from implemented server rules, live data files, and the client assets players see in game.</p>
          </aside>
        </header>

        <section id="start-route" className="mt-8 scroll-mt-28">
          <div className="grid gap-2 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-end">
            <h2 className="text-[22px] font-semibold leading-7 text-[color:var(--wiki-text)]">{t("startRouteTitle")}</h2>
            <p className="text-[13px] leading-6 text-[color:var(--wiki-muted)]">{t("startRouteIntro")}</p>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {START_LINKS.map((item) => {
              const Icon = item.icon;
              return (
              <Link
                key={item.href}
                href={item.href}
                className="group grid min-h-[138px] min-w-0 grid-rows-[32px_auto_1fr] rounded-[6px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 outline-2 outline-transparent transition-colors hover:border-[color:var(--wiki-accent)] focus-visible:outline-[color:var(--wiki-focus)] focus-visible:outline-offset-2 active:bg-[color:var(--wiki-accent-soft)]"
              >
                <span className="flex items-center justify-between"><Icon size={19} className="text-[color:var(--wiki-accent)]" /><ArrowRight size={16} className="text-[color:var(--wiki-faint)] transition-transform group-hover:translate-x-1 group-hover:text-[color:var(--wiki-accent)]" /></span>
                <strong className="mt-3 block text-[14px] font-semibold text-[color:var(--wiki-text)]">{t(item.titleKey)}</strong>
                <span className="mt-2 block text-[12px] leading-5 text-[color:var(--wiki-muted)]">{t(item.bodyKey)}</span>
              </Link>
              );
            })}
          </div>
        </section>

        <section id="live-values" className="mt-12 scroll-mt-28">
          <div className="grid gap-2 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-end">
            <h2 className="text-[22px] font-semibold leading-7 text-[color:var(--wiki-text)]">Live Arcane values</h2>
            <p className="text-[13px] leading-6 text-[color:var(--wiki-muted)]">The differences that change a new player&apos;s route immediately.</p>
          </div>
          <dl className="mt-5 grid overflow-hidden rounded-[6px] border border-[color:var(--wiki-border)] sm:grid-cols-2 xl:grid-cols-4">
            {LIVE_VALUES.map((item) => (
              <div key={item.label} className="min-w-0 border-b border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-4 py-5 sm:border-r xl:border-b-0 xl:last:border-r-0">
                <dt className="text-[10px] font-bold uppercase text-[color:var(--wiki-faint)]">{item.label}</dt>
                <dd className="mt-2 font-[family-name:var(--font-wiki-mono)] text-[25px] font-semibold text-[color:var(--wiki-accent)]">{item.value}</dd>
                <p className="mt-2 text-[11px] leading-5 text-[color:var(--wiki-muted)]">{item.note}</p>
              </div>
            ))}
          </dl>
        </section>

        <section id="current-events" className="mt-12 scroll-mt-28">
          <div className="grid gap-2 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-end">
            <h2 className="text-[22px] font-semibold leading-7 text-[color:var(--wiki-text)]">Current events</h2>
            <p className="text-[13px] leading-6 text-[color:var(--wiki-muted)]">Short material routes with fixed phases, daily boosted clears, and visible chest recipes.</p>
          </div>
          <div className="mt-5 grid gap-3 lg:grid-cols-2">
            {WIKI_EVENTS.map((event) => {
              const featuredChest = event.boxes[event.boxes.length - 1]?.item;
              const accentClass = event.slug === "eclipse" ? "border-[color:var(--wiki-eclipse)]/45" : "border-[color:var(--wiki-sunrise)]/45";
              return (
                <Link key={event.slug} href={`/${event.slug}`} className={`group grid min-w-0 gap-4 rounded-[6px] border bg-[color:var(--wiki-panel)] p-4 outline-2 outline-transparent transition-colors hover:bg-[color:var(--wiki-panel-strong)] focus-visible:outline-[color:var(--wiki-focus)] focus-visible:outline-offset-2 active:bg-[color:var(--wiki-accent-soft)] sm:grid-cols-[auto_minmax(0,1fr)] ${accentClass}`}>
                  <div className="flex items-center gap-2"><WikiItemIcon item={event.sigil} size="lg" />{featuredChest ? <WikiItemIcon item={featuredChest} size="lg" /> : null}</div>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-3"><h3 className="text-[17px] font-semibold text-[color:var(--wiki-text)]">{event.title}</h3><ArrowRight size={17} className="shrink-0 text-[color:var(--wiki-accent)] transition-transform group-hover:translate-x-1" /></div>
                    <p className="mt-2 text-[12px] leading-5 text-[color:var(--wiki-muted)]">Level {event.minimumLevel}+ | Up to {event.partySize} players | {event.boostedClears} boosted clears</p>
                    <p className="mt-3 flex items-center gap-2 text-[11px] text-[color:var(--wiki-faint)]"><Clock3 size={13} /> {event.cooldown} cooldown, {event.reconnectGrace} reconnect grace</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section id="guides" className="mt-12 scroll-mt-28">
          <div className="grid gap-2 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-end"><h2 className="text-[22px] font-semibold leading-7 text-[color:var(--wiki-text)]">{t("guidesTitle")}</h2><p className="text-[13px] leading-6 text-[color:var(--wiki-muted)]">{t("guidesIntro")}</p></div>
          <div className="mt-6 grid gap-9">
            {guideSections.map((section) => (
              <section key={section.title}>
                <h3 className="mb-3 text-[11px] font-bold uppercase text-[color:var(--wiki-faint)]">
                  {section.title}
                </h3>
                <WikiGuideGrid items={section.items} />
              </section>
            ))}
          </div>
        </section>

        <section id="what-is-arcane" className="mt-12 scroll-mt-28 border-t border-[color:var(--wiki-border)] pt-8">
          <div className="grid gap-6 lg:grid-cols-[180px_minmax(0,1fr)]">
            <div><Sparkles size={19} className="text-[color:var(--wiki-accent)]" /><h2 className="mt-3 text-[20px] font-semibold leading-7 text-[color:var(--wiki-text)]">{t("whatIsTitle")}</h2></div>
            <div><p className="text-[14px] leading-7 text-[color:var(--wiki-muted)]">{t("whatIsBody")}</p>
          <p className="mt-3 text-[14px] leading-7 text-[color:var(--wiki-muted)]">
            {t("feedbackPrefix")} {" "}
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[color:var(--wiki-link)] outline-2 outline-transparent transition-colors hover:text-[color:var(--wiki-text)] focus-visible:outline-[color:var(--wiki-focus)] focus-visible:outline-offset-2"
            >
              {t("feedbackLink")}
            </a>
            .
          </p>

          <p className="mt-5 border-l-2 border-[color:var(--wiki-accent)] pl-4 text-[13px] leading-6 text-[color:var(--wiki-muted)]">{t("callout")}</p></div>
          </div>
        </section>
      </div>
    </WikiPageShell>
  );
}
