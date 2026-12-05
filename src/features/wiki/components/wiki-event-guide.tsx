import { Box, CheckCircle2, Clock3, MapPin, Sparkles, UsersRound } from "lucide-react";
import { WikiDataTable, WikiItemIcon, WikiItemLine, WikiRecipeTable } from "@/features/wiki/components/wiki-data-table";
import { WikiPageHeader } from "@/features/wiki/components/wiki-page-header";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiSectionHeading } from "@/features/wiki/components/wiki-section-heading";
import { WikiToc } from "@/features/wiki/components/wiki-toc";
import type { WikiEventGuide } from "@/features/wiki/data/wiki-live-content";

export function WikiEventGuidePage({ event }: { event: WikiEventGuide }) {
  const featuredChest = event.boxes[event.boxes.length - 1]?.item;
  const eventAccent = event.slug === "eclipse"
    ? "border-[color:var(--wiki-eclipse)]/35 bg-[color:var(--wiki-eclipse-soft)] text-[color:var(--wiki-eclipse)]"
    : "border-[color:var(--wiki-sunrise)]/35 bg-[color:var(--wiki-sunrise-soft)] text-[color:var(--wiki-sunrise)]";
  const toc = [
    { label: "Run structure", href: "#run-structure" },
    { label: "Sigil rewards", href: "#sigil-rewards" },
    { label: "Sigil crafting", href: "#sigil-crafting" },
    { label: "Chest contents", href: "#chest-contents" },
  ];

  return (
    <WikiPageShell activeItem={event.slug} aside={<WikiToc title="ON THIS PAGE" items={toc} />}>
      <div className="grid min-w-0 gap-6 border-b border-[color:var(--wiki-border)] pb-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <WikiPageHeader eyebrow="Raids & Activities" title={event.title} subtitle={event.subtitle} bordered={false} />
        <div className={`flex min-w-0 items-center gap-3 rounded-[6px] border px-3 py-3 ${eventAccent}`} aria-label={`${event.title} items`}>
          <div className="flex items-center gap-2">
            <WikiItemIcon item={event.sigil} size="lg" />
            {featuredChest ? <WikiItemIcon item={featuredChest} size="lg" /> : null}
          </div>
          <div className="hidden min-w-0 pr-2 md:block">
            <p className="text-[10px] font-bold uppercase">Event currency</p>
            <p className="mt-1 whitespace-nowrap text-[12px] font-semibold text-[color:var(--wiki-text)]">{event.sigil.name}</p>
          </div>
        </div>
      </div>

      <section id="run-structure" className="mt-8 scroll-mt-28">
        <WikiSectionHeading icon={UsersRound} title="Run structure" />
        <p className="mt-2 max-w-[760px] text-[13px] leading-6 text-[color:var(--wiki-muted)]">Enter with a small party, clear four fixed phases, then spend boosted-clear sigils on the material focus or chest you need.</p>
        <dl className="mt-5 grid overflow-hidden rounded-[6px] border border-[color:var(--wiki-border)] sm:grid-cols-2 xl:grid-cols-3">
          {[
            ["Entry", event.entryNpc, MapPin],
            ["Minimum level", `Level ${event.minimumLevel}`, Sparkles],
            ["Party", `Up to ${event.partySize} players`, UsersRound],
            ["Boosted clears", `${event.boostedClears} per day`, Box],
            ["Cooldown", event.cooldown, Clock3],
            ["Reconnect grace", event.reconnectGrace, Clock3],
          ].map(([label, value, Icon]) => (
            <div key={String(label)} className="grid min-w-0 grid-cols-[28px_minmax(0,1fr)] gap-3 border-b border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-4 py-4 sm:border-r xl:[&:nth-child(3n)]:border-r-0">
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
        <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,0.72fr)_minmax(260px,0.28fr)]">
          <WikiDataTable columns={["Level", `${event.sigil.name} per boosted clear`]} rows={event.tiers.map((tier) => [tier.levels, tier.sigils])} minWidth="min-w-[420px]" />
          <aside className="border-l-2 border-[color:var(--wiki-accent)] bg-[color:var(--wiki-accent-soft)] px-4 py-4">
            <p className="text-[11px] font-bold uppercase text-[color:var(--wiki-accent)]">Reward focus</p>
            <p className="mt-2 text-[12px] leading-5 text-[color:var(--wiki-muted)]">Choose {event.focusOptions.join(", ")}. Balanced keeps the default spread.</p>
          </aside>
        </div>
      </section>

      <section id="sigil-crafting" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={Sparkles} title="Sigil crafting" />
        <div className="mt-4"><WikiRecipeTable recipes={event.recipes} /></div>
      </section>

      <section id="chest-contents" className="mt-10 scroll-mt-28">
        <WikiSectionHeading icon={Box} title="Chest contents" />
        <div className="mt-4 grid gap-3">
          {event.boxes.map((box) => {
            const chestRecipe = event.recipes.find((entry) => entry.output.vnum === box.item.vnum);
            const sigilCost = chestRecipe?.materials.find((ingredient) => ingredient.item.vnum === event.sigil.vnum)?.amount;

            return (
              <article key={box.item.vnum} className="grid min-w-0 gap-5 rounded-[6px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 md:grid-cols-[minmax(190px,0.38fr)_minmax(0,0.62fr)]">
                <div className="flex min-w-0 items-center gap-3 md:border-r md:border-[color:var(--wiki-border-soft)] md:pr-5">
                  <WikiItemIcon item={box.item} size="lg" />
                  <div className="min-w-0">
                    <h3 className="break-words text-[14px] font-semibold text-[color:var(--wiki-text)]">{box.item.name}</h3>
                    {sigilCost ? <p className="mt-1 text-[11px] text-[color:var(--wiki-gold)]">Craft with {event.sigil.name} x{sigilCost}</p> : null}
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-[10px] font-bold uppercase text-[color:var(--wiki-success)]"><CheckCircle2 size={13} /> Guaranteed</p>
                  <ul className="mt-3 grid min-w-0 gap-3 sm:grid-cols-2">
                    {box.guaranteed.map((drop) => <li key={`${box.item.vnum}-${drop.item.vnum}`}><WikiItemLine item={drop.item} amount={drop.amount} /></li>)}
                  </ul>
                  <div className="mt-4 border-t border-[color:var(--wiki-border-soft)] pt-3">
                    <p className="text-[10px] font-bold uppercase text-[color:var(--wiki-gold)]">Random slot</p>
                    <p className="mt-1 text-[12px] leading-5 text-[color:var(--wiki-muted)]">{box.random}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </WikiPageShell>
  );
}
