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

      <section
        className={`mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-6 px-4 pb-12 pt-20 sm:px-6 lg:grid-cols-[248px_minmax(0,1fr)] lg:items-start lg:gap-10 lg:pt-[103px] ${
          aside ? "xl:grid-cols-[248px_minmax(0,1fr)_216px] xl:gap-12" : ""
        }`}
      >
        <WikiSidebar
          sections={sidebarSections}
          searchPlaceholder={t("searchPlaceholder")}
          searchShortcut={t("searchShortcut")}
        />

        <article className="min-w-0 pb-6">{children}</article>

        {aside}
      </section>

      <Footer />
    </main>
  );
}
