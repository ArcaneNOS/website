import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { LucideIcon } from "lucide-react";
import { ChevronRight, MapPin, Ticket, UserRound } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WikiSidebar } from "@/components/wiki/wiki-sidebar";
import { imgWheelBg } from "@/lib/assets";
import { requireServerAuth } from "@/lib/require-server-auth";
import { buildWikiSidebarSections } from "@/lib/wiki-sidebar-sections";

type AkamurNpcPlacement = {
  npcDisplayName: string;
  imageUrl: string;
  mapName: string;
  posX: number;
  posY: number;
};

type AkamurCouponItem = {
  inputItemName: string;
  inputIconUrl: string;
};

type AkamurCouponRecipe = {
  couponCost: number;
  outputItemName: string;
  outputQuantity: number;
  outputIconUrl: string;
};

const akamurNpcPlacement: AkamurNpcPlacement = {
  npcDisplayName: "Akamur",
  imageUrl: "/assets/wiki/akamur-coupons/akamur-npc.png",
  mapName: "Desert Eagle City",
  posX: 123,
  posY: 171,
};

const akamurCouponItem: AkamurCouponItem = {
  inputItemName: "Akamur Coupon",
  inputIconUrl: "/assets/img/items/2450.webp",
};

const akamurCouponRecipes: AkamurCouponRecipe[] = [
  {
    couponCost: 10,
    outputItemName: "Winnie Whitefeather",
    outputQuantity: 1,
    outputIconUrl: "/assets/img/items/2463.webp",
  },
  {
    couponCost: 90,
    outputItemName: "Magical Camel (30 days)",
    outputQuantity: 1,
    outputIconUrl: "/assets/img/items/2452.webp",
  },
  {
    couponCost: 300,
    outputItemName: "Magical Camel Box (Quest)",
    outputQuantity: 1,
    outputIconUrl: "/assets/img/items/336.webp",
  },
  {
    couponCost: 600,
    outputItemName: "Colourful Jeep Box",
    outputQuantity: 1,
    outputIconUrl: "/assets/img/items/1743.webp",
  },
  {
    couponCost: 1000,
    outputItemName: "Windsurfer",
    outputQuantity: 1,
    outputIconUrl: "/assets/img/items/2619.webp",
  },
  {
    couponCost: 2000,
    outputItemName: "'Billy Boneshaker' Bike",
    outputQuantity: 1,
    outputIconUrl: "/assets/img/items/1503.webp",
  },
  {
    couponCost: 4000,
    outputItemName: "Black Unicorn",
    outputQuantity: 1,
    outputIconUrl: "/assets/img/items/2593.webp",
  },
];

function SectionHeading({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">
      <Icon size={16} strokeWidth={2} />
      {title}
    </div>
  );
}

function AkamurNpcCard() {
  return (
    <article className="rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-4 sm:p-5">
      <div className="grid gap-5 sm:grid-cols-[128px_minmax(0,1fr)]">
        <div className="flex min-h-[160px] items-end justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-4 pt-4">
          <Image
            src={akamurNpcPlacement.imageUrl}
            alt={`${akamurNpcPlacement.npcDisplayName} NPC`}
            width={96}
            height={160}
            unoptimized
            className="h-[150px] w-auto object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.4)]"
          />
        </div>

        <div className="min-w-0 self-center">
          <h2 className="text-[24px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
            {akamurNpcPlacement.npcDisplayName}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.05em] text-[color:var(--wiki-faint)]">
                <MapPin size={14} strokeWidth={2} />
                Location
              </div>
              <p className="mt-2 text-[15px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{akamurNpcPlacement.mapName}</p>
            </div>
            <div className="rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.05em] text-[color:var(--wiki-faint)]">
                <MapPin size={14} strokeWidth={2} />
                Position
              </div>
              <p className="mt-2 text-[15px] font-extrabold leading-5 text-[color:var(--wiki-text)]">
                X {akamurNpcPlacement.posX} / Y {akamurNpcPlacement.posY}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function CouponRecipeCard({
  recipe,
  labels,
}: {
  recipe: AkamurCouponRecipe;
  labels: {
    couponCostLabel: string;
    outputLabel: string;
  };
}) {
  return (
    <article className="grid min-h-[136px] grid-cols-[56px_minmax(0,1fr)] gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-3">
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="flex size-[52px] items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
          <Image
            src={akamurCouponItem.inputIconUrl}
            alt={`${akamurCouponItem.inputItemName} icon`}
            width={38}
            height={38}
            unoptimized
            className="size-[38px] object-contain [image-rendering:pixelated]"
          />
        </div>
        <ChevronRight size={16} strokeWidth={2} className="rotate-90 text-[color:var(--wiki-faint)]" />
        <div className="flex size-[52px] items-center justify-center rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)]">
          <Image
            src={recipe.outputIconUrl}
            alt={`${recipe.outputItemName} icon`}
            width={44}
            height={44}
            unoptimized
            className="size-11 object-contain [image-rendering:pixelated]"
          />
        </div>
      </div>

      <div className="min-w-0 self-center">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">
          {labels.couponCostLabel}
        </p>
        <p className="mt-1 text-[18px] font-extrabold leading-tight text-[color:var(--wiki-text)]">
          {akamurCouponItem.inputItemName} x{recipe.couponCost.toLocaleString("en-US")}
        </p>

        <div className="mt-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] p-3">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-faint)]">{labels.outputLabel}</p>
          <p className="mt-1 text-[16px] font-extrabold leading-5 text-[color:var(--wiki-text)]">{recipe.outputItemName}</p>
          <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-[color:var(--wiki-muted)]">
            <span className="rounded-md bg-[color:var(--wiki-purple-soft)] px-2 py-1 text-[color:var(--wiki-purple)]">Output x{recipe.outputQuantity}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function TableOfContents({
  title,
  labels,
}: {
  title: string;
  labels: {
    npc: string;
    crafting: string;
  };
}) {
  return (
    <aside className="hidden xl:block xl:border-l xl:border-[color:var(--wiki-border)] xl:pl-8">
      <div className="sticky top-[102px] pt-[2px]">
        <h2 className="mb-7 text-[12px] font-extrabold text-[color:var(--wiki-muted)]">{title}</h2>
        <nav className="space-y-6 text-[13px] font-semibold text-[color:var(--wiki-muted)]">
          <a href="#npc-changes" className="block transition-colors hover:text-[color:var(--wiki-text)]">
            {labels.npc}
          </a>
          <a href="#coupon-crafting" className="block transition-colors hover:text-[color:var(--wiki-text)]">
            {labels.crafting}
          </a>
        </nav>
      </div>
    </aside>
  );
}

export default async function AkamurCouponsPage() {
  await requireServerAuth("/akamur-coupons");

  const t = await getTranslations("akamurCouponsGuide");
  const wikiT = await getTranslations("wiki");
  const sidebarSections = buildWikiSidebarSections(wikiT, "akamurCoupons");
  const recipeLabels = {
    couponCostLabel: t("couponCostLabel"),
    outputLabel: t("outputLabel"),
  };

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

          <section id="npc-changes" className="mt-8 scroll-mt-28">
            <SectionHeading icon={UserRound} title={t("npcTitle")} />
            <div className="mt-4">
              <AkamurNpcCard />
            </div>
          </section>

          <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

          <section id="coupon-crafting" className="scroll-mt-28 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] p-4 sm:p-5">
            <SectionHeading icon={Ticket} title={t("craftingTitle")} />
            <p className="mt-3 max-w-[650px] text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
              {t("craftingBody")}
            </p>
            <div className="mt-5 grid gap-3 lg:grid-cols-2">
              {akamurCouponRecipes.map((recipe) => (
                <CouponRecipeCard key={`${recipe.couponCost}-${recipe.outputItemName}`} recipe={recipe} labels={recipeLabels} />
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

        <TableOfContents
          title={wikiT("tocTitle")}
          labels={{
            npc: t("toc.npc"),
            crafting: t("toc.crafting"),
          }}
        />
      </section>

      <Footer />
    </main>
  );
}
