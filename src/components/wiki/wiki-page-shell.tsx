import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import {
  buildWikiSidebarSections,
  type WikiSidebarActiveItem,
} from "@/lib/wiki-sidebar-sections";

type WikiPageShellProps = {
  activeItem: WikiSidebarActiveItem;
  aside?: ReactNode;
  children: ReactNode;
};

export async function WikiPageShell({ activeItem, aside, children }: WikiPageShellProps) {
  const t = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(t, activeItem);

  return (
    <main className="wiki-theme min-h-screen overflow-x-clip bg-[color:var(--wiki-bg)] text-[color:var(--wiki-text)]">
      <Navbar />

      <a href="#wiki-content" className="fixed left-3 top-3 z-[100] -translate-y-20 rounded-[4px] bg-[color:var(--wiki-accent)] px-3 py-2 text-[12px] font-semibold text-[color:var(--wiki-accent-ink)] outline-2 outline-transparent transition-transform focus:translate-y-0 focus-visible:outline-[color:var(--wiki-focus)]">Skip to wiki content</a>

      <section
        className={`mx-auto grid w-full max-w-[1540px] grid-cols-1 gap-6 px-4 pb-14 pt-20 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-9 lg:pt-[94px] ${
          aside ? "xl:grid-cols-[260px_minmax(0,1fr)_220px] xl:gap-10" : ""
        }`}
      >
        <WikiSidebar
          sections={sidebarSections}
          searchPlaceholder={t("searchPlaceholder")}
          searchShortcut={t("searchShortcut")}
        />

        <article id="wiki-content" className="min-w-0 pb-8">{children}</article>

        {aside}
      </section>

      <Footer />
    </main>
  );
}
