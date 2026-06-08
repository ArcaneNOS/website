import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { BookOpen, ChevronRight, Clock3, Crosshair, Flame, Gauge, MapPin, Moon, Package, Shield, Sparkles, Sun, Sword, Waves } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { imgWheelBg } from "@/lib/assets";
import { requireServerAuth } from "@/lib/require-server-auth";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

type PassiveEffect = {
  label: string;
  icon: typeof Sparkles;
};

type PassiveMaterial = {
  name: string;
  vnum: number;
  imageUrl: string;
};

type PassiveGuide = {
  title: string;
  itemVnum: number;
  itemIconUrl: string;
  description: string;
  materials: PassiveMaterial[];
  effects: PassiveEffect[];
};

const npc = {
  name: "Devil's Envoy",
  mapName: "NosVille",
  x: 145,
  y: 63,
  facing: 6,
  imageUrl: "/assets/img/npcs/378.png",
  mapUrl: "/assets/img/maps/1.png",
};

const passiveGuides: PassiveGuide[] = [
  {
    title: "NosVille Strength",
    itemVnum: 31010,
    itemIconUrl: "/assets/img/items/31052.webp",
    description: "Combined knowledge of NosVille residents.",
    materials: [
      { name: "Little Chicken King", vnum: 31000, imageUrl: "/assets/img/npcs/388.png" },
      { name: "Little Cuby", vnum: 30027, imageUrl: "/assets/img/npcs/3209.png" },
      { name: "Little Ginseng", vnum: 30028, imageUrl: "/assets/img/npcs/284.png" },
      { name: "Little Castra", vnum: 30029, imageUrl: "/assets/img/npcs/285.png" },
      { name: "Little Spider", vnum: 30030, imageUrl: "/assets/img/npcs/3210.png" },
      { name: "Little Slade", vnum: 30031, imageUrl: "/assets/img/npcs/286.png" },
    ],
    effects: [
      { label: "Skill cooldowns are reduced by 5%", icon: Clock3 },
      { label: "Water resistance is increased by 5", icon: Waves },
      { label: "Dark resistance is increased by 5", icon: Moon },
      { label: "Fire resistance is increased by 5", icon: Flame },
      { label: "Light resistance is increased by 5", icon: Sun },
      { label: "Movement speed is increased by 1", icon: Gauge },
    ],
  },
  {
    title: "Desert Strength",
    itemVnum: 31011,
    itemIconUrl: "/assets/img/items/31052.webp",
    description: "Combined knowledge of Desert residents.",
    materials: [
      { name: "Little Ibrahim", vnum: 30034, imageUrl: "/assets/img/npcs/1028.png" },
      { name: "Little Kertos", vnum: 30035, imageUrl: "/assets/img/npcs/1046.png" },
      { name: "Little Valakus", vnum: 30036, imageUrl: "/assets/img/npcs/1044.png" },
      { name: "Little Grenigas", vnum: 30037, imageUrl: "/assets/img/npcs/1058.png" },
      { name: "Little Glacerus", vnum: 30033, imageUrl: "/assets/img/npcs/2049.png" },
      { name: "Little Draco", vnum: 30032, imageUrl: "/assets/img/npcs/2034.png" },
    ],
    effects: [
      { label: "Magic attacks are increased by 80", icon: Sparkles },
      { label: "All attacks are increased by 50", icon: Sword },
      { label: "Damage taken is reduced by 8%", icon: Shield },
      { label: "Critical chance is increased by 3%", icon: Crosshair },
      { label: "Critical damage is increased by 15%", icon: Flame },
    ],
  },
];

function SectionHeading({ icon: Icon, title }: { icon: typeof Sparkles; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
      <Icon size={16} strokeWidth={2} />
      {title}
    </div>
  );
}

function MaterialList({ materials }: { materials: PassiveMaterial[] }) {
  return (
    <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
      {materials.map((material) => (
        <div
          key={material.vnum}
          className="flex min-h-[58px] min-w-0 items-center gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-2"
        >
          <Image
            src={material.imageUrl}
            alt={material.name}
            width={48}
            height={48}
            unoptimized
            className="size-10 shrink-0 object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)]"
          />
          <div className="min-w-0">
            <p className="whitespace-normal break-words text-[12px] font-extrabold leading-4 text-[color:var(--wiki-text)]">
              {material.name}
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-[color:var(--wiki-faint)]">x1</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function EffectList({ effects }: { effects: PassiveEffect[] }) {
  return (
    <div className="mt-3 grid gap-2 sm:grid-cols-2">
      {effects.map((effect) => {
        const Icon = effect.icon;

        return (
          <div
            key={effect.label}
            className="flex min-h-[52px] min-w-0 items-center gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-2"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)]">
              <Icon size={18} strokeWidth={2} />
            </span>
            <p className="whitespace-normal break-words text-[12px] font-extrabold leading-5 text-[color:var(--wiki-text)]">
              {effect.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function PassiveCard({
  passive,
  labels,
}: {
  passive: PassiveGuide;
  labels: {
    materialsTitle: string;
    effectsTitle: string;
  };
}) {
  return (
    <section id={passive.title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-28 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex size-[62px] shrink-0 items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
          <Image
            src={passive.itemIconUrl}
            alt={passive.title}
            width={46}
            height={46}
            unoptimized
            className="size-[46px] object-contain"
          />
        </div>
        <div className="min-w-0">
          <h2 className="mt-1 text-[22px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
            {passive.title}
          </h2>
          <p className="mt-2 text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
            {passive.description}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4">
        <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <SectionHeading icon={Package} title={labels.materialsTitle} />
          <MaterialList materials={passive.materials} />
        </div>

        <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <SectionHeading icon={Sparkles} title={labels.effectsTitle} />
          <EffectList effects={passive.effects} />
        </div>
      </div>
    </section>
  );
}

function TableOfContents({
  title,
  labels,
}: {
  title: string;
  labels: {
    npc: string;
    nosville: string;
    desert: string;
  };
}) {
  return (
    <aside className="hidden xl:block xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-8">
      <div className="sticky top-[102px] pt-[2px]">
        <h2 className="mb-7 text-[12px] font-extrabold text-[color:var(--wiki-muted)]">{title}</h2>
        <nav className="space-y-6 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
          <a href="#devils-envoy" className="block transition-colors hover:text-[color:var(--wiki-text)]">
            {labels.npc}
          </a>
          <a href="#nosville-strength" className="block transition-colors hover:text-[color:var(--wiki-text)]">
            {labels.nosville}
          </a>
          <a href="#desert-strength" className="block transition-colors hover:text-[color:var(--wiki-text)]">
            {labels.desert}
          </a>
        </nav>
      </div>
    </aside>
  );
}

export default async function PassivesPage() {
  await requireServerAuth("/passives");

  const t = await getTranslations("passivesGuide");
  const wikiT = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(wikiT, "passives");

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
          changelogTitle={wikiT("changelog.title")}
          changelogSubtitle={wikiT("changelog.subtitle")}
        />

        <article className="min-w-0">
          <header>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--wiki-purple)]">
              {t("eyebrow")}
            </p>
            <h1 className="mt-3 text-[34px] font-extrabold leading-tight text-[color:var(--wiki-text)] sm:text-[42px]">
              {t("title")}
            </h1>
            <p className="mt-3 max-w-[650px] text-[15px] font-semibold leading-7 text-[color:var(--wiki-muted)]">
              {t("subtitle")}
            </p>
          </header>

          <section id="devils-envoy" className="mt-8 scroll-mt-28 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-center">
              <div className="min-w-0">
                <SectionHeading icon={BookOpen} title={t("npcTitle")} />
                <div className="mt-4 flex min-w-0 items-center gap-4">
                  <div className="relative flex size-[88px] shrink-0 items-center justify-center overflow-hidden rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
                    <Image
                      src={npc.imageUrl}
                      alt={npc.name}
                      width={92}
                      height={120}
                      unoptimized
                      className="h-[80px] w-auto object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)]"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[22px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
                      {npc.name}
                    </h2>
                    <div className="mt-2 flex flex-wrap gap-2 text-[12px] font-semibold text-[color:var(--wiki-muted)]">
                      <span className="inline-flex items-center gap-1 rounded-md bg-[color:var(--wiki-panel-strong)] px-2.5 py-1">
                        <MapPin size={13} />
                        {npc.mapName}
                      </span>
                      <span className="rounded-md bg-[color:var(--wiki-panel-strong)] px-2.5 py-1">
                        X {npc.x}, Y {npc.y}
                      </span>
                    </div>
                    <p className="mt-3 max-w-[560px] text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
                      {t("npcBody", { x: npc.x, y: npc.y, facing: npc.facing })}
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
                <Image
                  src={npc.mapUrl}
                  alt={npc.mapName}
                  width={220}
                  height={140}
                  unoptimized
                  className="h-auto max-h-[140px] w-full object-contain"
                />
                <div className="border-t border-[color:var(--wiki-border-soft)] px-3 py-2 text-[11px] font-semibold text-[color:var(--wiki-faint)]">
                  {t("mapCaption", { map: npc.mapName, x: npc.x, y: npc.y })}
                </div>
              </div>
            </div>
          </section>

          <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

          <div className="grid gap-6">
            {passiveGuides.map((passive) => (
              <PassiveCard
                key={passive.itemVnum}
                passive={passive}
                labels={{
                  materialsTitle: t("materialsTitle"),
                  effectsTitle: t("effectsTitle"),
                }}
              />
            ))}
          </div>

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

        <TableOfContents
          title={wikiT("tocTitle")}
          labels={{
            npc: t("toc.npc"),
            nosville: "NosVille Strength",
            desert: "Desert Strength",
          }}
        />
      </section>

      <Footer />
    </main>
  );
}
