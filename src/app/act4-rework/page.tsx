import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, ChevronRight, MapPin, Package, ScrollText, UserRound } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { imgWheelBg } from "@/lib/assets";
import { getItemIconUrl } from "@/lib/item-icons";
import { requireServerAuth } from "@/lib/require-server-auth";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

type CraftingRecipe = {
  materialName: string;
  materialIconId?: number;
  materialQuantity: number;
  outputName: string;
  outputIconId?: number;
  outputQuantity: number;
};

type CraftingSide = {
  side: string;
  craftingNpc: string;
  mapName: string;
  position: string;
  materialName: string;
  materialIconId: number;
  acquisition: string;
  recipes: CraftingRecipe[];
};

const ACT4_CRAFTING_SIDES: CraftingSide[] = [
  {
    side: "Angel Side",
    craftingNpc: "Aurelius Roshu",
    mapName: "Citadel (Angel)",
    position: "X 40 / Y 49",
    materialName: "Angel's Lingering Soul",
    materialIconId: 30023,
    acquisition: "Kill Angel faction players in Act 4.",
    recipes: [
      { materialName: "Angel's Lingering Soul", materialIconId: 30023, materialQuantity: 1, outputName: "Angel Wings", outputIconId: 1685, outputQuantity: 1 },
      { materialName: "Angel's Lingering Soul", materialIconId: 30023, materialQuantity: 3, outputName: "Archangel Wings", outputIconId: 2650, outputQuantity: 1 },
      { materialName: "Angel's Lingering Soul", materialIconId: 30023, materialQuantity: 3, outputName: "Ice Flower", outputIconId: 2451, outputQuantity: 5 },
      { materialName: "Angel's Lingering Soul", materialIconId: 30023, materialQuantity: 5, outputName: "Dragon Health Potion", outputIconId: 4607, outputQuantity: 10 },
      { materialName: "Angel's Lingering Soul", materialIconId: 30023, materialQuantity: 10, outputName: "Golden Wings", outputIconId: 2730, outputQuantity: 1 },
      { materialName: "Angel's Lingering Soul", materialIconId: 30023, materialQuantity: 50, outputName: "Tattoo Safeguard Scroll", outputIconId: 4274, outputQuantity: 1 },
      { materialName: "Angel's Lingering Soul", materialIconId: 30023, materialQuantity: 50, outputName: "Rune of Fortune Scroll", outputIconId: 4278, outputQuantity: 1 },
      { materialName: "Angel's Lingering Soul", materialIconId: 30023, materialQuantity: 100, outputName: "Fafnir's Bugle", outputIconId: 2914, outputQuantity: 1 },
      { materialName: "Angel's Lingering Soul", materialIconId: 30023, materialQuantity: 999, outputName: "Skytaker Title", outputQuantity: 1 },
    ],
  },
  {
    side: "Demon Side",
    craftingNpc: "Aurelius Roshu",
    mapName: "Citadel (Demon)",
    position: "X 40 / Y 49",
    materialName: "Demon's Lingering Soul",
    materialIconId: 30024,
    acquisition: "Kill Demon faction players in Act 4.",
    recipes: [
      { materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 1, outputName: "Devil Wings", outputIconId: 1686, outputQuantity: 1 },
      { materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 3, outputName: "Archdaemon Wings", outputIconId: 2651, outputQuantity: 1 },
      { materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 3, outputName: "Ice Flower", outputIconId: 2451, outputQuantity: 5 },
      { materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 5, outputName: "Dragon Health Potion", outputIconId: 4607, outputQuantity: 10 },
      { materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 10, outputName: "Onyx Wings", outputIconId: 2731, outputQuantity: 1 },
      { materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 50, outputName: "Tattoo Safeguard Scroll", outputIconId: 4274, outputQuantity: 1 },
      { materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 50, outputName: "Rune of Fortune Scroll", outputIconId: 4278, outputQuantity: 1 },
      { materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 100, outputName: "Fafnir's Bugle", outputIconId: 2914, outputQuantity: 1 },
      { materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 999, outputName: "Helltaker Title", outputQuantity: 1 },
    ],
  },
];

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function SectionHeading({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
      <Icon size={16} strokeWidth={2} />
      {title}
    </div>
  );
}

function ItemIcon({ iconId, name }: { iconId?: number; name: string }) {
  if (!iconId) {
    return (
      <span className="flex size-[38px] items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-purple-soft)] text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
        {getInitials(name)}
      </span>
    );
  }

  return (
    <span className="flex size-[42px] items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
      <Image
        src={getItemIconUrl(iconId)}
        alt={name}
        width={34}
        height={34}
        unoptimized
        className="object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)] [image-rendering:pixelated]"
      />
    </span>
  );
}

function ItemStack({
  name,
  iconId,
  quantity,
  label,
}: {
  name: string;
  iconId?: number;
  quantity: number;
  label: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <ItemIcon iconId={iconId} name={name} />
      <div className="min-w-0">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">{label}</p>
        <p className="mt-1 break-words text-[13px] font-extrabold leading-4 text-[color:var(--wiki-text)]">{name}</p>
        <p className="mt-1 text-[12px] font-extrabold text-[color:var(--wiki-purple)]">x{quantity}</p>
      </div>
    </div>
  );
}

function InfoPill({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3 py-2">
      <Icon size={17} strokeWidth={2} className="shrink-0 text-[color:var(--wiki-purple)]" />
      <span className="min-w-0">
        <span className="block text-[10px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">{label}</span>
        <span className="block break-words text-[12px] font-extrabold leading-4 text-[color:var(--wiki-text)]">{value}</span>
      </span>
    </div>
  );
}

function CraftingSideCard({
  side,
  labels,
}: {
  side: CraftingSide;
  labels: {
    npcLabel: string;
    mapLabel: string;
    positionLabel: string;
    acquisitionLabel: string;
    materialLabel: string;
    outputLabel: string;
  };
}) {
  return (
    <article className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <span className="inline-flex rounded-md bg-[color:var(--wiki-purple-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--wiki-purple)]">
            {side.side}
          </span>
          <h3 className="mt-3 break-words text-[24px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
            {side.materialName}
          </h3>
          <p className="mt-3 rounded-md bg-[color:var(--wiki-purple-soft)] px-3 py-2 text-[12px] font-extrabold leading-5 text-[color:var(--wiki-purple)]">
            {labels.acquisitionLabel}: {side.acquisition}
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-3 lg:w-[520px]">
          <InfoPill icon={UserRound} label={labels.npcLabel} value={side.craftingNpc} />
          <InfoPill icon={MapPin} label={labels.mapLabel} value={side.mapName} />
          <InfoPill icon={Package} label={labels.positionLabel} value={side.position} />
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {side.recipes.map((recipe) => (
          <div
            key={`${side.side}-${recipe.materialQuantity}-${recipe.outputName}`}
            className="grid gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3 sm:grid-cols-[minmax(0,1fr)_34px_minmax(0,1fr)] sm:items-center"
          >
            <ItemStack
              name={recipe.materialName}
              iconId={recipe.materialIconId}
              quantity={recipe.materialQuantity}
              label={labels.materialLabel}
            />
            <div className="hidden justify-center sm:flex">
              <ArrowRight size={17} strokeWidth={2.1} className="text-[color:var(--wiki-faint)]" />
            </div>
            <ItemStack
              name={recipe.outputName}
              iconId={recipe.outputIconId}
              quantity={recipe.outputQuantity}
              label={labels.outputLabel}
            />
          </div>
        ))}
      </div>
    </article>
  );
}

function TableOfContents({ title, craftingLabel }: { title: string; craftingLabel: string }) {
  return (
    <aside className="hidden xl:sticky xl:top-[102px] xl:block xl:max-h-[calc(100dvh-130px)] xl:self-start xl:overflow-y-auto xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-8">
      <div className="pt-[2px]">
        <h2 className="mb-7 text-[12px] font-extrabold text-[color:var(--wiki-muted)]">{title}</h2>
        <nav className="space-y-5 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
          <a href="#crafting" className="block transition-colors hover:text-[color:var(--wiki-text)]">
            {craftingLabel}
          </a>
        </nav>
      </div>
    </aside>
  );
}

export default async function Act4ReworkPage() {
  await requireServerAuth("/act4-rework");

  const t = await getTranslations("act4ReworkGuide");
  const wikiT = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(wikiT, "act4Rework");

  return (
    <main
      className="min-h-screen overflow-x-clip bg-[#001030] bg-cover bg-top bg-no-repeat text-[color:var(--wiki-text)]"
      style={{ backgroundImage: `url(${imgWheelBg})` }}
    >
      <Navbar />

      <section className="mx-auto grid w-full max-w-[1396px] grid-cols-1 gap-6 px-4 pb-10 pt-20 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-10 lg:pb-[48px] lg:pt-[103px] xl:grid-cols-[260px_minmax(0,860px)_220px] xl:gap-12">
        <WikiSidebar
          sections={sidebarSections}
          searchPlaceholder={wikiT("searchPlaceholder")}
          searchShortcut={wikiT("searchShortcut")}
        />

        <article className="min-w-0">
          <header>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--wiki-purple)]">
              {t("eyebrow")}
            </p>
            <h1 className="mt-3 text-[34px] font-extrabold leading-tight text-[color:var(--wiki-text)] sm:text-[42px]">
              {t("title")}
            </h1>
            <p className="mt-3 max-w-[680px] text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              {t("subtitle")}
            </p>
          </header>

          <section id="crafting" className="mt-8 scroll-mt-28">
            <SectionHeading icon={ScrollText} title={t("craftingTitle")} />
            <div className="mt-4 grid gap-5">
              {ACT4_CRAFTING_SIDES.map((side) => (
                <CraftingSideCard
                  key={side.side}
                  side={side}
                  labels={{
                    npcLabel: t("npcLabel"),
                    mapLabel: t("mapLabel"),
                    positionLabel: t("positionLabel"),
                    acquisitionLabel: t("acquisitionLabel"),
                    materialLabel: t("materialLabel"),
                    outputLabel: t("outputLabel"),
                  }}
                />
              ))}
            </div>
          </section>

          <a
            href="/wiki"
            className="mt-6 flex min-h-[64px] items-center justify-between gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-5 transition-colors hover:border-[color:var(--wiki-purple)]"
          >
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold text-[color:var(--wiki-muted)]">{t("backLabel")}</span>
              <span className="block text-[15px] font-extrabold text-[color:var(--wiki-text)]">{wikiT("title")}</span>
            </span>
            <ChevronRight size={18} strokeWidth={1.9} className="shrink-0 text-[color:var(--wiki-muted)]" />
          </a>
        </article>

        <TableOfContents title={wikiT("tocTitle")} craftingLabel={t("toc.crafting")} />
      </section>

      <Footer />
    </main>
  );
}
