import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

async function importShopDisplayModule() {
  const source = await readFile(new URL("../../src/features/shop/shop-display.ts", import.meta.url), "utf8");
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;

  return import(`data:text/javascript;base64,${Buffer.from(transpiled).toString("base64")}`);
}

function createItem(overrides) {
  return {
    id: overrides.id ?? overrides.vnum,
    vnum: overrides.vnum,
    price: overrides.price ?? 10,
    categoryId: overrides.categoryId ?? 1,
    quantity: overrides.quantity ?? 1,
    sortOrder: overrides.sortOrder ?? 999,
    isFeatured: overrides.isFeatured ?? false,
    discountPercent: overrides.discountPercent ?? null,
    name: overrides.name ?? `Item #${overrides.vnum}`,
    description: null,
    iconUrl: `/assets/img/items/${overrides.vnum}.webp`,
  };
}

test("shop display names append package quantity after the item name", async () => {
  const { formatShopItemName } = await importShopDisplayModule();

  assert.equal(formatShopItemName("Premium Battle Pass", 1), "Premium Battle Pass");
  assert.equal(formatShopItemName("Equipment Protection Scroll", 5), "Equipment Protection Scroll (x5)");
});

test("default shop page prioritizes high-conversion items before seed order", async () => {
  const { paginateShopItems, sortShopItemsForDefaultPage } = await importShopDisplayModule();
  const items = [
    createItem({ vnum: 1270, sortOrder: 1, name: "Tree with Yellow Fruit" }),
    createItem({ vnum: 1218, sortOrder: 82, name: "Equipment Protection Scroll" }),
    createItem({ vnum: 30091, sortOrder: 91, name: "Paid Starter Pack" }),
    createItem({ vnum: 30092, sortOrder: 92, name: "Premium Starter Bundle" }),
    createItem({ vnum: 31110, sortOrder: 93, name: "Basic Archer Class Change" }),
    createItem({ vnum: 31111, sortOrder: 94, name: "Basic Mage Class Change" }),
    createItem({ vnum: 31112, sortOrder: 95, name: "Basic Swordman Class Change" }),
    createItem({ vnum: 31113, sortOrder: 96, name: "Basic Martial Artist Class Change" }),
    createItem({ vnum: 31114, sortOrder: 97, name: "Premium Archer Class Change" }),
    createItem({ vnum: 31115, sortOrder: 98, name: "Premium Mage Class Change" }),
    createItem({ vnum: 31116, sortOrder: 99, name: "Premium Swordman Class Change" }),
    createItem({ vnum: 31117, sortOrder: 100, name: "Premium Martial Artist Class Change" }),
    createItem({ vnum: 9283, sortOrder: 101, name: "Premium Battle Pass" }),
    createItem({ vnum: 30089, sortOrder: 96, name: "Auto-Loot Ticket (30 Days)" }),
    createItem({ vnum: 1363, sortOrder: 80, name: "Lower SP Protection Scroll" }),
  ];

  const sorted = sortShopItemsForDefaultPage(items);

  assert.deepEqual(sorted.map((item) => item.vnum), [
    30091,
    30092,
    9283,
    31114,
    31115,
    31116,
    31117,
    31110,
    31111,
    31112,
    31113,
    1218,
    1363,
    30089,
    1270,
  ]);
  assert.deepEqual(paginateShopItems(sorted, 1, 10).map((item) => item.vnum), [
    30091,
    30092,
    9283,
    31114,
    31115,
    31116,
    31117,
    31110,
    31111,
    31112,
  ]);
  assert.deepEqual(paginateShopItems(sorted, 2, 10).map((item) => item.vnum), [
    31113,
    1218,
    1363,
    30089,
    1270,
  ]);
});

test("recommended shop page filters and orders high-intent purchases", async () => {
  const {
    getShopItemRecommendationLabelKey,
    sortRecommendedShopItems,
  } = await importShopDisplayModule();
  const items = [
    createItem({ vnum: 1270, sortOrder: 1, name: "Reward Coupon" }),
    createItem({ vnum: 1218, sortOrder: 82, name: "Equipment Protection Scroll" }),
    createItem({ vnum: 9283, sortOrder: 97, name: "Premium Battle Pass" }),
    createItem({ vnum: 30091, sortOrder: 98, name: "Paid Starter Pack" }),
    createItem({ vnum: 30092, sortOrder: 99, name: "Premium Starter Bundle" }),
    createItem({ vnum: 31110, sortOrder: 93, name: "Basic Archer Class Change" }),
    createItem({ vnum: 31111, sortOrder: 94, name: "Basic Mage Class Change" }),
    createItem({ vnum: 31112, sortOrder: 95, name: "Basic Swordman Class Change" }),
    createItem({ vnum: 31113, sortOrder: 96, name: "Basic Martial Artist Class Change" }),
    createItem({ vnum: 31114, sortOrder: 97, name: "Premium Archer Class Change" }),
    createItem({ vnum: 31115, sortOrder: 98, name: "Premium Mage Class Change" }),
    createItem({ vnum: 31116, sortOrder: 99, name: "Premium Swordman Class Change" }),
    createItem({ vnum: 31117, sortOrder: 100, name: "Premium Martial Artist Class Change" }),
    createItem({ vnum: 30089, sortOrder: 96, name: "Auto-Loot Ticket (90 Days)" }),
    createItem({ vnum: 5797, sortOrder: 85, name: "Inventory Expansion Ticket (Permanent)" }),
    createItem({ vnum: 5676, sortOrder: 86, name: "Partner's Backpack (Permanent)" }),
  ];

  const sorted = sortRecommendedShopItems(items);

  assert.deepEqual(sorted.map((item) => item.vnum), [
    30091,
    30092,
    9283,
    31114,
    31115,
    31116,
    31117,
    31110,
    31111,
    31112,
    31113,
    30089,
    5797,
    1218,
    5676,
  ]);
  assert.equal(getShopItemRecommendationLabelKey(sorted[0]), "recommendedBestValue");
  assert.equal(getShopItemRecommendationLabelKey(sorted[3]), "recommendedUtility");
  assert.equal(getShopItemRecommendationLabelKey(sorted[12]), "recommendedUtility");
  assert.equal(getShopItemRecommendationLabelKey(sorted[13]), "recommendedProgression");
  assert.equal(getShopItemRecommendationLabelKey(sorted[14]), "recommendedPetHelp");
  assert.equal(getShopItemRecommendationLabelKey(items[0]), null);
});

test("pets and partners shop page promotes Aegir specialist partner card first", async () => {
  const { paginateShopItems, sortPetsPartnersShopItems } = await importShopDisplayModule();
  const items = [
    createItem({ vnum: 5676, id: 79, sortOrder: 79, name: "Partner's Backpack (Permanent)" }),
    createItem({ vnum: 5677, id: 80, sortOrder: 80, name: "Pet Basket (Permanent)" }),
    createItem({ vnum: 1103, id: 40, sortOrder: 40, name: "Skin for Bob" }),
    createItem({ vnum: 4800, id: 101, sortOrder: 101, name: "Aegir's Specialist Partner Card" }),
  ];

  const sorted = sortPetsPartnersShopItems(items);

  assert.deepEqual(sorted.map((item) => item.vnum), [
    4800,
    1103,
    5676,
    5677,
  ]);
  assert.deepEqual(paginateShopItems(sorted, 1, 2).map((item) => item.vnum), [
    4800,
    1103,
  ]);
});

test("paid starter bundle images are available by vnum", async () => {
  const paidStarterImage = await readFile(new URL("../../public/assets/img/items/30091.webp", import.meta.url));
  const premiumStarterImage = await readFile(new URL("../../public/assets/img/items/30092.webp", import.meta.url));

  assert.ok(paidStarterImage.length > 0);
  assert.ok(premiumStarterImage.length > 0);
});

test("class change item images are available by API icon id", async () => {
  for (const iconId of [33010, 33011, 33012, 33013, 33014, 33015, 33016, 33017]) {
    const image = await readFile(new URL(`../../public/assets/img/items/${iconId}.webp`, import.meta.url));
    assert.ok(image.length > 0, `${iconId}.webp`);
  }
});

test("specialist point set unlock image is available by API icon id", async () => {
  const image = await readFile(new URL("../../public/assets/img/items/33018.webp", import.meta.url));

  assert.ok(image.length > 0, "33018.webp");
});

test("starter pack descriptions can expose their contents section", async () => {
  const { getShopItemDescriptionLines } = await importShopDisplayModule();
  const description = [
    "This pack contains starter items.",
    "[Contents]",
    "2x Divine Fairies selected on the website",
    "Choose from Elkaim, Ladine, Rumial, or Varik.",
    "1x Rainbow Pearl",
    "2x Auto-Loot Ticket (7 Days)",
    "1x Enchanting Unicorn Box",
  ].join("[n]");

  assert.deepEqual(getShopItemDescriptionLines(description), [
    "This pack contains starter items.",
  ]);
  assert.deepEqual(getShopItemDescriptionLines(description, {
    hiddenLines: ["1x Rainbow Pearl"],
    preserveMetadataSections: true,
  }), [
    "This pack contains starter items.",
    "Contents:",
    "2x Divine Fairies selected on the website",
    "Choose from Elkaim, Ladine, Rumial, or Varik.",
    "2x Auto-Loot Ticket (7 Days)",
    "1x Enchanting Unicorn Box",
  ]);
});

test("shop components use formatted item labels and default page local pagination", async () => {
  const page = await readFile(new URL("../../src/features/shop/shop-page.tsx", import.meta.url), "utf8");
  const grid = await readFile(new URL("../../src/features/shop/components/shop-item-grid.tsx", import.meta.url), "utf8");
  const card = await readFile(new URL("../../src/features/shop/components/shop-item-card.tsx", import.meta.url), "utf8");
  const dialog = await readFile(new URL("../../src/features/shop/components/shop-item-dialog.tsx", import.meta.url), "utf8");
  const cartDialog = await readFile(new URL("../../src/features/shop/components/shop-cart-dialog.tsx", import.meta.url), "utf8");

  assert.match(page, /DEFAULT_SHOP_CATALOG_LIMIT/);
  assert.match(page, /RECOMMENDED_SHOP_TAB/);
  assert.match(page, /PETS_PARTNERS_SHOP_TAB/);
  assert.match(page, /sortRecommendedShopItems/);
  assert.match(page, /sortShopItemsForDefaultPage/);
  assert.match(page, /sortPetsPartnersShopItems/);
  assert.match(page, /paginateShopItems/);
  assert.match(page, /getShopItemRecommendationLabelKey/);
  assert.match(page, /recommendedSlug=\{RECOMMENDED_SHOP_TAB\}/);
  assert.match(page, /getItemBadge=\{isRecommendedCatalogView \? getRecommendationBadge : undefined\}/);
  assert.match(grid, /formatShopItemName\(item\.name,\s*item\.quantity\)/);
  assert.match(grid, /badge=\{getItemBadge\?\.\(item\)\}/);
  assert.match(card, /badge\?: string \| null/);
  assert.match(dialog, /formatShopItemName\(item\.name,\s*item\.quantity\)/);
  assert.match(cartDialog, /formatShopItemName\(entry\.item\.name,\s*entry\.item\.quantity\)/);
});

test("shop recommended tab and badge labels exist in every locale", async () => {
  const locales = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];
  const keys = [
    "recommended",
    "recommendedBestValue",
    "recommendedProgression",
    "recommendedUtility",
    "recommendedPetHelp",
  ];

  for (const locale of locales) {
    const messages = JSON.parse(
      await readFile(new URL(`../../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"),
    );

    for (const key of keys) {
      assert.equal(typeof messages.shop[key], "string", `${locale} shop.${key}`);
      assert.notEqual(messages.shop[key].trim(), "", `${locale} shop.${key}`);
    }
  }
});

test("shop pagination exposes full catalog context instead of a tiny page window", async () => {
  const page = await readFile(new URL("../../src/features/shop/shop-page.tsx", import.meta.url), "utf8");
  const hook = await readFile(new URL("../../src/features/shop/use-shop.ts", import.meta.url), "utf8");
  const pagination = await readFile(new URL("../../src/features/shop/components/shop-pagination.tsx", import.meta.url), "utf8");

  assert.match(hook, /totalItems:\s*data\.pagination\.total/);
  assert.match(page, /itemRangeLabel=\{t\("itemRange"/);
  assert.match(page, /statusLabel=\{t\("pageStatus"/);
  assert.match(pagination, /getShopPaginationItems/);
  assert.match(pagination, /xl:w-\[1509px\]/);
  assert.match(pagination, /ChevronsLeft/);
  assert.match(pagination, /ChevronsRight/);
  assert.match(pagination, /ELLIPSIS/);
  assert.doesNotMatch(pagination, /page\s*-\s*2/);
});

test("shop coin totals use a contrast-safe price badge", async () => {
  const priceBadge = await readFile(new URL("../../src/features/shop/components/shop-price-badge.tsx", import.meta.url), "utf8");
  const dialog = await readFile(new URL("../../src/features/shop/components/shop-item-dialog.tsx", import.meta.url), "utf8");
  const cartDialog = await readFile(new URL("../../src/features/shop/components/shop-cart-dialog.tsx", import.meta.url), "utf8");

  assert.match(priceBadge, /bg-\[#071a3f\]/);
  assert.match(priceBadge, /text-\[#ffda45\]/);
  assert.match(dialog, /<ShopPriceBadge\s+amount=\{totalPrice\}/);
  assert.match(cartDialog, /<ShopPriceBadge\s+amount=\{lineTotal\}\s+size="sm"/);
  assert.match(cartDialog, /<ShopPriceBadge\s+amount=\{total\}/);
  assert.doesNotMatch(dialog, /text-\[#5c94db\]/);
  assert.doesNotMatch(cartDialog, /text-\[#5c94db\]/);
});
