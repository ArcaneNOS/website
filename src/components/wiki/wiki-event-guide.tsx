import { Box, Clock3, MapPin, Sparkles, UsersRound } from "lucide-react";
import { WikiDataTable, WikiRecipeTable } from "@/components/wiki/wiki-data-table";
import { WikiPageHeader } from "@/components/wiki/wiki-page-header";
import { WikiPageShell } from "@/components/wiki/wiki-page-shell";
import { WikiSectionHeading } from "@/components/wiki/wiki-section-heading";
import { WikiToc } from "@/components/wiki/wiki-toc";
import type { WikiEventGuide } from "@/data/wiki-live-content";

export function WikiEventGuidePage({ event }: { event: WikiEventGuide }) {
  const toc = [
    { label: "Run structure", href: "#run-structure" },
    { label: "Sigil rewards", href: "#sigil-rewards" },
    { label: "Sigil crafting", href: "#sigil-crafting" },
    { label: "Chest contents", href: "#chest-contents" },
  ];

  return (
    <WikiPageShell activeItem={event.slug} aside={<WikiToc title="ON THIS PAGE" items={toc} />}>
      <WikiPageHeader eyebrow="Raids & Activities" title={event.title} subtitle={event.subtitle} />

      <section id="run-structure" className="mt-8 scroll-mt-28">
        <WikiSectionHeading icon={UsersRound} title="Run structure" />
        <dl className="mt-4 grid border-y border-[color:var(--wiki-border)] sm:grid-cols-2">
          {[
            ["Entry", event.entryNpc, MapPin],
            ["Minimum level", `Level ${event.minimumLevel}`, Sparkles],
            ["Party", `Up to ${event.partySize} players`, UsersRound],
            ["Boosted clears", `${event.boostedClears} per day`, Box],
            ["Cooldown", event.cooldown, Clock3],
            ["Reconnect grace", event.reconnectGrace, Clock3],
          ].map(([label, value, Icon]) => (
            <div key={String(label)} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 border-b border-[color:var(--wiki-border-soft)] px-1 py-4 sm:odd:border-r sm:odd:pr-5 sm:even:pl-5">
              <Icon size={17} className="mt-0.5 text-[color:var(--wiki-accent)]" />
              <div><dt className="text-[11px] font-bold uppercase text-[color:var(--wiki-faint)]">{String(label)}</dt><dd className="mt-1 text-[13px] font-semibold text-[color:var(--wiki-text)]">{String(value)}</dd></div>
            </div>
          ))}
        </dl>
        <ol className="mt-6 grid gap-0 border-l border-[color:var(--wiki-border)] pl-5">
          {["Defeat the crystal guards", "Protect the core", "Defeat the Soul Keepers", "Defeat the Guardian"].map((step, index) => (
            <li key={step} className="relative border-b border-[color:var(--wiki-border-soft)] py-4 last:border-b-0">
              <span className="absolute -left-[29px] top-4 flex size-4 items-center justify-center rounded-full bg-[color:var(--wiki-accent)] text-[9px] font-bold text-[color:var(--wiki-accent-ink)]">{index + 1}</span>
              <p className="text-[14px] font-semibold text-[color:var(--wiki-text)]">{step}</p>
              <p className="mt-1 text-[12px] leading-5 text-[color:var(--wiki-muted)]">Each wave also grants Dragon Skin, Dragon Blood, and Dragon Heart x12.</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="sigil-rewards" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={Sparkles} title={`${event.sigil.name} rewards`} />
        <p className="mt-3 text-[13px] leading-6 text-[color:var(--wiki-muted)]">Choose {event.focusOptions.join(", ")}. Balanced keeps the default spread.</p>
        <div className="mt-4"><WikiDataTable columns={["Level", `${event.sigil.name} per boosted clear`]} rows={event.tiers.map((tier) => [tier.levels, tier.sigils])} minWidth="min-w-[420px]" /></div>
      </section>

      <section id="sigil-crafting" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={Sparkles} title="Sigil crafting" />
        <div className="mt-4"><WikiRecipeTable recipes={event.recipes} /></div>
      </section>

      <section id="chest-contents" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={Box} title="Chest contents" />
        <div className="mt-4"><WikiDataTable columns={["Chest", "Guaranteed", "Random slot"]} rows={event.boxes.map((box) => [box.item.name, box.guaranteed.map((drop) => `${drop.item.name} x${drop.amount}`).join("; "), box.random])} /></div>
      </section>
    </WikiPageShell>
  );
}
