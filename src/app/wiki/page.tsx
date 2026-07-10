import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { WikiGuideGrid } from "@/components/wiki/wiki-guide-grid";
import { WikiPageShell } from "@/components/wiki/wiki-page-shell";
import { WikiToc, type WikiTocItem } from "@/components/wiki/wiki-toc";
import { SUPPORT_URL } from "@/lib/social-links";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

type WikiTranslator = (key: string) => string;

function buildTocItems(t: WikiTranslator): WikiTocItem[] {
  return [
    { label: t("toc.startRoute"), href: "#start-route" },
    { label: t("toc.guides"), href: "#guides" },
    { label: t("toc.whatIsArcane"), href: "#what-is-arcane" },
  ];
}

const START_LINKS = [
  { href: "/server-differences", titleKey: "startRouteSteps.threeTitle", bodyKey: "startRouteSteps.threeBody" },
  { href: "/progression", titleKey: "startRouteSteps.twoTitle", bodyKey: "startRouteSteps.twoBody" },
  { href: "/starter-packs", titleKey: "startRouteSteps.oneTitle", bodyKey: "startRouteSteps.oneBody" },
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
      <div className="max-w-[820px]">
        <header>
          <p className="text-[11px] font-bold uppercase text-[color:var(--wiki-accent)]">
            Live server reference
          </p>
          <h1 className="mt-2 text-[32px] font-semibold leading-tight text-[color:var(--wiki-text)] sm:text-[40px]">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-[760px] text-[14px] leading-7 text-[color:var(--wiki-muted)] sm:text-[15px]">
            {t("intro")} <strong className="font-bold text-[color:var(--wiki-link)]">{t("introStrong")}</strong>. {t("introSuffix")}
          </p>
        </header>

        <section id="start-route" className="mt-8 scroll-mt-28">
          <h2 className="text-[22px] font-extrabold leading-7 text-[color:var(--wiki-text)]">{t("startRouteTitle")}</h2>
          <p className="mt-2 text-[14px] font-semibold leading-7 text-[color:var(--wiki-muted)]">{t("startRouteIntro")}</p>
          <div className="mt-4 border-y border-[color:var(--wiki-border)]">
            {START_LINKS.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="group grid grid-cols-[38px_minmax(0,1fr)_20px] items-center gap-3 border-b border-[color:var(--wiki-border-soft)] px-2 py-4 transition-colors last:border-b-0 hover:bg-white/[0.025]"
              >
                <span className="flex size-8 items-center justify-center rounded-full border border-[color:var(--wiki-border)] text-[11px] font-semibold text-[color:var(--wiki-accent)]">
                  {index + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-extrabold text-[color:var(--wiki-text)]">{t(item.titleKey)}</span>
                  <span className="mt-1 block text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">{t(item.bodyKey)}</span>
                </span>
                <ArrowRight size={18} strokeWidth={2} className="text-[color:var(--wiki-accent)] transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>

        <section id="guides" className="mt-10 scroll-mt-28">
          <h2 className="text-[22px] font-extrabold leading-7 text-[color:var(--wiki-text)]">{t("guidesTitle")}</h2>
          <p className="mt-2 text-[14px] font-semibold leading-7 text-[color:var(--wiki-muted)]">{t("guidesIntro")}</p>
          <div className="mt-5 grid gap-8">
            {guideSections.map((section) => (
              <section key={section.title}>
                <h3 className="mb-3 text-[12px] font-extrabold uppercase text-[color:var(--wiki-faint)]">
                  {section.title}
                </h3>
                <WikiGuideGrid items={section.items} />
              </section>
            ))}
          </div>
        </section>

        <section id="what-is-arcane" className="mt-10 scroll-mt-28">
          <h2 className="text-[22px] font-extrabold leading-7 text-[color:var(--wiki-text)]">{t("whatIsTitle")}</h2>
          <p className="mt-3 text-[14px] font-semibold leading-7 text-[color:var(--wiki-muted)]">{t("whatIsBody")}</p>
          <p className="mt-3 text-[14px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
            {t("feedbackPrefix")} {" "}
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[color:var(--wiki-link)] transition-colors hover:text-[color:var(--wiki-text)]"
            >
              {t("feedbackLink")}
            </a>
            .
          </p>

          <p className="mt-5 border-l-2 border-[color:var(--wiki-accent)] pl-4 text-[13px] leading-6 text-[color:var(--wiki-muted)]">{t("callout")}</p>
        </section>
      </div>
    </WikiPageShell>
  );
}
