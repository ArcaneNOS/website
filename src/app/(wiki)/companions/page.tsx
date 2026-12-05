import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/companions");

import { PawPrint, ShieldCheck, Sparkles } from "lucide-react";
import { WikiPageHeader } from "@/features/wiki/components/wiki-page-header";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiSectionHeading } from "@/features/wiki/components/wiki-section-heading";
import { WikiToc } from "@/features/wiki/components/wiki-toc";
import { COMPANION_CHANGES } from "@/features/wiki/data/wiki-live-content";

export default async function CompanionsPage() {
  return (
    <WikiPageShell activeItem="companions" aside={<WikiToc title="ON THIS PAGE" items={[{ label: "Current changes", href: "#current-changes" }, { label: "Equipment", href: "#equipment" }]} />}>
      <WikiPageHeader eyebrow="Systems" title="Pets & partners" subtitle="Confirmed Arcane changes to companion levelling, survivability, buffs, equipment, and skill access." />
      <section id="current-changes" className="mt-8 scroll-mt-28">
        <WikiSectionHeading icon={PawPrint} title="Current changes" />
        <ul className="mt-4 border-y border-[color:var(--wiki-border)]">
          {COMPANION_CHANGES.slice(0, 4).map((change) => (
            <li key={change.title} className="grid gap-1 border-b border-[color:var(--wiki-border-soft)] py-4 last:border-b-0 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-6">
              <strong className="text-[13px] font-semibold text-[color:var(--wiki-text)]">{change.title}</strong>
              <span className="text-[13px] leading-6 text-[color:var(--wiki-muted)]">{change.body}</span>
            </li>
          ))}
        </ul>
      </section>
      <section id="equipment" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={ShieldCheck} title="Equipment and skills" />
        <ul className="mt-4 border-y border-[color:var(--wiki-border)]">
          {COMPANION_CHANGES.slice(4).map((change, index) => {
            const Icon = index === 0 ? ShieldCheck : Sparkles;
            return <li key={change.title} className="grid grid-cols-[24px_minmax(0,1fr)] gap-3 border-b border-[color:var(--wiki-border-soft)] py-4 last:border-b-0"><Icon size={17} className="mt-1 text-[color:var(--wiki-accent)]" /><p className="text-[13px] leading-6 text-[color:var(--wiki-muted)]"><strong className="font-semibold text-[color:var(--wiki-text)]">{change.title}: </strong>{change.body}</p></li>;
          })}
        </ul>
      </section>
    </WikiPageShell>
  );
}
