import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/akamur-coupons");

import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ChevronRight, MapPin, Ticket, UserRound } from "lucide-react";
import { WikiBackLink } from "@/features/wiki/components/wiki-back-link";
import { WikiPageHeader } from "@/features/wiki/components/wiki-page-header";
import { WikiPageShell } from "@/features/wiki/components/wiki-page-shell";
import { WikiSectionHeading } from "@/features/wiki/components/wiki-section-heading";
import { WikiToc } from "@/features/wiki/components/wiki-toc";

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
  posX: 54,
  posY: 160,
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
            <span className="rounded-md bg-[color:var(--wiki-accent-soft)] px-2 py-1 text-[color:var(--wiki-accent)]">Output x{recipe.outputQuantity}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default async function AkamurCouponsPage() {
  const t = await getTranslations("akamurCouponsGuide");
  const wikiT = await getTranslations("wiki");
  const recipeLabels = {
    couponCostLabel: t("couponCostLabel"),
    outputLabel: t("outputLabel"),
  };

  const tocItems = [
    { label: t("toc.npc"), href: "#npc-changes" },
    { label: t("toc.crafting"), href: "#coupon-crafting" },
  ];

  return (
    <WikiPageShell
      activeItem="akamurCoupons"
      aside={<WikiToc title={wikiT("tocTitle")} items={tocItems} />}
    >
      <WikiPageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <section id="npc-changes" className="mt-8 scroll-mt-28">
        <WikiSectionHeading icon={UserRound} title={t("npcTitle")} />
        <div className="mt-4">
          <AkamurNpcCard />
        </div>
      </section>

      <div className="my-8 h-px bg-[color:var(--wiki-border-soft)]" />

      <section id="coupon-crafting" className="scroll-mt-28 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] p-4 sm:p-5">
        <WikiSectionHeading icon={Ticket} title={t("craftingTitle")} />
        <p className="mt-3 max-w-[650px] text-[13px] font-semibold leading-6 text-[color:var(--wiki-muted)]">
          {t("craftingBody")}
        </p>
        <div className="mt-5 grid gap-3 lg:grid-cols-2">
          {akamurCouponRecipes.map((recipe) => (
            <CouponRecipeCard key={`${recipe.couponCost}-${recipe.outputItemName}`} recipe={recipe} labels={recipeLabels} />
          ))}
        </div>
      </section>

      <WikiBackLink label={t("backLabel")} title={wikiT("title")} />
    </WikiPageShell>
  );
}
