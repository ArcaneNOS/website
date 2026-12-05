import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/act4-rework");

import { Package, ScrollText } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { WikiBackLink } from "@/features/wiki/components/wiki-back-link";
import { WikiRecipeTable } from "@/features/wiki/components/wiki-data-table";
import { WikiPageHeader } from "@/features/wiki/components/wiki-page-header";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiSectionHeading } from "@/features/wiki/components/wiki-section-heading";
import { WikiToc } from "@/features/wiki/components/wiki-toc";
import { FAIRY_POWDER_RECIPES } from "@/features/wiki/data/wiki-live-content";

export default async function Act4ReworkPage() {
  const wikiT = await getTranslations("wiki");
  const tocItems = [
    { label: "Fairy Powder", href: "#fairy-powder" },
    { label: "Crafting", href: "#crafting" },
  ];

  return (
    <WikiPageShell activeItem="act4Rework" aside={<WikiToc title={wikiT("tocTitle")} items={tocItems} />}>
      <WikiPageHeader
        eyebrow="Act 4"
        title="Fairy Powder crafting"
        subtitle="Fairy Powder is the current Act 4 crafting material. Farm it from monsters, then use Amelia Glacia to make scrolls, stones, amulets, essences, and fairies."
        subtitleMaxWidthClassName="max-w-[680px]"
      />

      <section id="fairy-powder" className="mt-8 scroll-mt-28">
        <WikiSectionHeading icon={Package} title="Where Fairy Powder drops" />
        <dl className="mt-4 grid border-y border-[color:var(--wiki-border)] sm:grid-cols-3">
          {[["Drop source", "Every Act 4 monster"], ["Drop chance", "5% per monster"], ["Crafting NPC", "Amelia Glacia (NPC 566)"]].map(([label, value]) => (
            <div key={label} className="border-b border-[color:var(--wiki-border-soft)] px-4 py-4 sm:border-b-0 sm:border-r sm:last:border-r-0">
              <dt className="text-[11px] font-bold uppercase text-[color:var(--wiki-faint)]">{label}</dt>
              <dd className="mt-1 text-[14px] font-semibold text-[color:var(--wiki-text)]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="crafting" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={ScrollText} title="What Fairy Powder crafts" />
        <div className="mt-4"><WikiRecipeTable recipes={FAIRY_POWDER_RECIPES} /></div>
      </section>

      <WikiBackLink label="Back to" title={wikiT("title")} />
    </WikiPageShell>
  );
}
