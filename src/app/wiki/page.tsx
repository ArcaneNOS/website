import { getTranslations } from "next-intl/server";
import { Sparkles } from "lucide-react";
import { WikiGuideGrid } from "@/components/wiki/wiki-guide-grid";
import { WikiPageShell } from "@/components/wiki/wiki-page-shell";
import { WikiToc, type WikiTocItem } from "@/components/wiki/wiki-toc";
import { requireServerAuth } from "@/lib/require-server-auth";
import { SUPPORT_URL } from "@/lib/social-links";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

type WikiTranslator = (key: string) => string;

function buildTocItems(t: WikiTranslator): WikiTocItem[] {
  return [
    { label: t("toc.guides"), href: "#guides" },
    { label: t("toc.whatIsArcane"), href: "#what-is-arcane" },
  ];
}

export default async function WikiPage() {
  await requireServerAuth("/wiki");

  const t = await getTranslations("wiki");
  const guideItems = buildWikiSidebarSections(t, "introduction")
    .flatMap((section) => section.items)
    .filter((item) => item.href);

  return (
    <WikiPageShell
      activeItem="introduction"
      aside={<WikiToc title={t("tocTitle")} items={buildTocItems(t)} />}
    >
      <div className="max-w-[704px]">
        <header>
          <h1 className="text-[34px] font-semibold leading-tight text-[color:var(--wiki-text)] sm:text-[40px]">
            {t("title")}
          </h1>
          <p className="mt-4 text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)] sm:text-[16px]">
            {t("intro")} <strong className="font-bold text-[color:var(--wiki-link)]">{t("introStrong")}</strong>. {t("introSuffix")}
          </p>
        </header>

        <section id="guides" className="mt-8 scroll-mt-28">
          <h2 className="text-[22px] font-semibold leading-7 text-[color:var(--wiki-text)]">{t("guidesTitle")}</h2>
          <p className="mt-2 text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
            {t("guidesIntro")}
          </p>
          <div className="mt-4">
            <WikiGuideGrid items={guideItems} />
          </div>
        </section>

        <section id="what-is-arcane" className="mt-10 scroll-mt-28">
          <h2 className="text-[22px] font-semibold leading-7 text-[color:var(--wiki-text)]">{t("whatIsTitle")}</h2>
          <p className="mt-3 text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
            {t("whatIsBody")}
          </p>
          <p className="mt-3 text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
            {t("feedbackPrefix")}{" "}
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
            <p className="text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              {t("callout")}
            </p>
          </div>
        </section>
      </div>
    </WikiPageShell>
  );
}
