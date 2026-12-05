import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/act-6-1");

import { Hammer, ScrollText, ShieldCheck } from "lucide-react";
import { WikiDataTable, WikiRecipeTable } from "@/features/wiki/components/wiki-data-table";
import { WikiPageHeader } from "@/features/wiki/components/wiki-page-header";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiSectionHeading } from "@/features/wiki/components/wiki-section-heading";
import { WikiToc } from "@/features/wiki/components/wiki-toc";
import { A61_CRAFTING_GROUPS, A61_DAILY_QUESTS, MASK_RECIPES } from "@/features/wiki/data/wiki-live-content";

export default async function Act61Page() {
  const toc = [
    { label: "Daily quests", href: "#daily-quests" },
    { label: "Crafting", href: "#crafting" },
    { label: "Changed masks", href: "#changed-masks" },
  ];

  return (
    <WikiPageShell activeItem="act61" aside={<WikiToc title="ON THIS PAGE" items={toc} />}>
      <WikiPageHeader eyebrow="Progression & crafting" title="Act 6.1" subtitle="Daily objectives, exact rewards, production-scroll recipes, and the current changed mask ingredients." />

      <section id="daily-quests" className="mt-8 scroll-mt-28">
        <WikiSectionHeading icon={ScrollText} title="Daily quests" />
        <div className="mt-4"><WikiDataTable columns={["Quest", "NPC", "Objective", "Rewards"]} rows={A61_DAILY_QUESTS.map((quest) => [`${quest.title}${quest.level ? ` (Lv. ${quest.level})` : ""}`, quest.npc, quest.objective, quest.rewards.join("; ")])} minWidth="min-w-[860px]" /></div>
      </section>

      <section id="crafting" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={Hammer} title="Act 6.1 crafting" />
        <div className="mt-5 grid gap-8">
          {A61_CRAFTING_GROUPS.map((group) => (
            <section key={group.id} id={group.id} className="scroll-mt-28">
              <h3 className="text-[18px] font-semibold text-[color:var(--wiki-text)]">{group.title}</h3>
              <p className="mt-1 text-[12px] leading-5 text-[color:var(--wiki-muted)]"><strong className="font-semibold text-[color:var(--wiki-accent)]">{group.source}.</strong> {group.note}</p>
              <div className="mt-3"><WikiRecipeTable recipes={group.recipes} /></div>
            </section>
          ))}
        </div>
      </section>

      <section id="changed-masks" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={ShieldCheck} title="Changed mask recipes" />
        <p className="mt-3 text-[13px] leading-6 text-[color:var(--wiki-muted)]">Both recipes use Charred Mask Parchment as the producer item. The parchment is consumed when the craft succeeds.</p>
        <div className="mt-4"><WikiRecipeTable recipes={MASK_RECIPES} /></div>
      </section>
    </WikiPageShell>
  );
}
