import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { WikiGuideGrid } from "@/components/wiki/wiki-guide-grid";
import { WikiPageShell } from "@/components/wiki/wiki-page-shell";
import { WikiToc, type WikiTocItem } from "@/components/wiki/wiki-toc";
import { requireServerAuth } from "@/lib/require-server-auth";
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
  await requireServerAuth("/wiki");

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
          <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--wiki-accent)]">
            Live server reference
          </p>
          <h1 className="mt-3 text-[34px] font-extrabold leading-tight text-[color:var(--wiki-text)] sm:text-[42px]">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-[760px] text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)] sm:text-[16px]">
            {t("intro")} <strong className="font-bold text-[color:var(--wiki-link)]">{t("introStrong")}</strong>. {t("introSuffix")}
          </p>
        </header>

        <section id="start-route" className="mt-8 scroll-mt-28">
          <h2 className="text-[22px] font-extrabold leading-7 text-[color:var(--wiki-text)]">{t("startRouteTitle")}</h2>
          <p className="mt-2 text-[14px] font-semibold leading-7 text-[color:var(--wiki-muted)]">{t("startRouteIntro")}</p>
          <div className="mt-4 grid gap-3">
            {START_LINKS.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="group grid grid-cols-[38px_minmax(0,1fr)_20px] items-center gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-4 py-4 transition-colors hover:border-[color:var(--wiki-accent)]"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-[color:var(--wiki-accent-soft)] text-[13px] font-extrabold text-[color:var(--wiki-accent)]">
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
                <h3 className="mb-3 text-[12px] font-extrabold uppercase tracking-[0.07em] text-[color:var(--wiki-faint)]">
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

          <div className="mt-5 grid grid-cols-[48px_minmax(0,1fr)] items-center gap-4 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 py-5 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-6 sm:px-6">
            <div className="flex size-[44px] items-center justify-center rounded-full bg-[color:var(--wiki-accent-soft)] text-[color:var(--wiki-accent)] sm:size-[56px]">
              <Sparkles size={28} strokeWidth={2} className="sm:size-8" />
            </div>
            <p className="text-[14px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              <CheckCircle2 size={16} className="mr-2 inline text-[color:var(--wiki-accent)]" />
              {t("callout")}
            </p>
          </div>
        </section>
      </div>
    </WikiPageShell>
  );
}
