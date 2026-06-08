import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];
const akamurNpcImageSha256 = "9796bcc33f21d505c51e731ebc3f3a78b6a829907d3b9e2b8843d6bdad962b73";

test("akamur coupons wiki page presents player-facing NPC and recipe data", async () => {
  const source = await readFile(new URL("../src/app/akamur-coupons/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<Navbar \/>/);
  assert.match(source, /<Footer \/>/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /WikiSidebar/);
  assert.match(source, /requireServerAuth\("\/akamur-coupons"\)/);
  assert.match(source, /getTranslations\("akamurCouponsGuide"\)/);
  assert.match(source, /buildWikiSidebarSections\(wikiT, "akamurCoupons"\)/);
  assert.match(source, /npcDisplayName: "Akamur"/);
  assert.match(source, /mapName: "Desert Eagle City"/);
  assert.match(source, /posX: 123/);
  assert.match(source, /posY: 171/);
  assert.match(source, /inputItemName: "Akamur Coupon"/);
  assert.match(source, /inputIconUrl: "\/assets\/img\/items\/2450\.webp"/);
  assert.match(source, /akamurCouponRecipes/);

  for (const recipe of [
    { cost: 10, name: "Winnie Whitefeather", icon: 2463 },
    { cost: 90, name: "Magical Camel (30 days)", icon: 2452 },
    { cost: 300, name: "Magical Camel Box (Quest)", icon: 336 },
    { cost: 600, name: "Colourful Jeep Box", icon: 1743 },
    { cost: 1000, name: "Windsurfer", icon: 2619 },
    { cost: 2000, name: "'Billy Boneshaker' Bike", icon: 1503 },
    { cost: 4000, name: "Black Unicorn", icon: 2593 },
  ]) {
    assert.match(source, new RegExp(`couponCost: ${recipe.cost}`));
    assert.match(source, new RegExp(`outputItemName: "${recipe.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
    assert.match(source, new RegExp(`outputIconUrl: "\\/assets\\/img\\/items\\/${recipe.icon}\\.webp"`));
  }

  assert.match(source, /\/assets\/wiki\/akamur-coupons\/akamur-npc\.png/);
  assert.doesNotMatch(source, /old-coupon-npc\.png/);
  assert.doesNotMatch(source, /\/assets\/wiki\/akamur-coupons\/coupon\.png/);
  assert.doesNotMatch(source, /limited-reward\.png/);
  assert.doesNotMatch(source, /thirty-day-reward\.png/);
  assert.doesNotMatch(source, /permanent-box\.png/);
  assert.doesNotMatch(source, /permanent-gift\.png/);
  assert.doesNotMatch(source, /Delete Coupon trades with this NPC/);
  assert.doesNotMatch(source, /Add NPC to Desert Eagle City/);
  assert.doesNotMatch(source, /Delete all interactions with him/);
  assert.doesNotMatch(source, /Interaction cleanup/);
  assert.doesNotMatch(source, /map_npc_id/);
  assert.doesNotMatch(source, /producer_map_npc_id/);
  assert.doesNotMatch(source, /NPC vnum/);
  assert.doesNotMatch(source, /Map NPC/);
  assert.doesNotMatch(source, /Dialog \/ facing/);
  assert.doesNotMatch(source, /Recipe owner/);
  assert.doesNotMatch(source, /Recipe note points this exchange/);
  assert.doesNotMatch(source, /server-files\/map_npc_placement/);
  assert.doesNotMatch(source, /server-files\/recipes/);
  assert.doesNotMatch(source, /Input vnum/);
  assert.doesNotMatch(source, /Item vnum/);
  assert.doesNotMatch(source, /Icon \{/);
  assert.doesNotMatch(source, /Icon \d+/);
  assert.doesNotMatch(source, /zts\d+e/);
  assert.doesNotMatch(source, /Raw data/);

  const npcImage = await readFile(new URL("../public/assets/wiki/akamur-coupons/akamur-npc.png", import.meta.url));
  assert.equal(createHash("sha256").update(npcImage).digest("hex"), akamurNpcImageSha256);

  for (const iconId of [2450, 2463, 2452, 336, 1743, 2619, 1503, 2593]) {
    await access(new URL(`../public/assets/img/items/${iconId}.webp`, import.meta.url));
  }
});

test("akamur coupons are linked from the wiki sidebar, protected, and translated", async () => {
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middlewareSource = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /WikiSidebarActiveItem = "introduction" \| "quests" \| "passives" \| "raidBoxes" \| "sealMechanics" \| "communityQuests" \| "akamurCoupons"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.akamurCoupons"\)/);
  assert.match(sidebarSectionsSource, /href: "\/akamur-coupons"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "akamurCoupons"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/akamur-coupons"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/akamur-coupons\/:path\*"/);

  await access(new URL("../public/assets/wiki/akamur-coupons/akamur-npc.png", import.meta.url));

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wiki.sidebar.akamurCoupons, "string", `${locale} wiki.sidebar.akamurCoupons`);
    assert.ok(messages.wiki.sidebar.akamurCoupons.length > 0, `${locale} wiki.sidebar.akamurCoupons is empty`);
    assert.equal(typeof messages.akamurCouponsGuide.title, "string", `${locale} akamurCouponsGuide.title`);
    assert.ok(messages.akamurCouponsGuide.title.includes("Akamur"), `${locale} akamurCouponsGuide.title names Akamur`);
    assert.equal(typeof messages.akamurCouponsGuide.subtitle, "string", `${locale} akamurCouponsGuide.subtitle`);
    assert.equal(typeof messages.akamurCouponsGuide.npcTitle, "string", `${locale} akamurCouponsGuide.npcTitle`);
    assert.equal(typeof messages.akamurCouponsGuide.craftingTitle, "string", `${locale} akamurCouponsGuide.craftingTitle`);
    assert.equal(typeof messages.akamurCouponsGuide.couponCostLabel, "string", `${locale} akamurCouponsGuide.couponCostLabel`);
    assert.equal(typeof messages.akamurCouponsGuide.durationLabel, "string", `${locale} akamurCouponsGuide.durationLabel`);
    assert.equal(typeof messages.akamurCouponsGuide.outputLabel, "string", `${locale} akamurCouponsGuide.outputLabel`);
    assert.equal(typeof messages.akamurCouponsGuide.backLabel, "string", `${locale} akamurCouponsGuide.backLabel`);
  }
});
