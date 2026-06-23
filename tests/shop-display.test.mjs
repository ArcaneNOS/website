import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

async function importShopDisplayModule() {
  const source = await readFile(new URL("../src/lib/shop-display.ts", import.meta.url), "utf8");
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
    createItem({ vnum: 9283, sortOrder: 97, name: "Premium Battle Pass" }),
    createItem({ vnum: 30089, sortOrder: 96, name: "Auto-Loot Ticket (30 Days)" }),
    createItem({ vnum: 1363, sortOrder: 80, name: "Lower SP Protection Scroll" }),
  ];

  const sorted = sortShopItemsForDefaultPage(items);

  assert.deepEqual(sorted.map((item) => item.vnum), [9283, 1218, 1363, 30089, 1270]);
  assert.deepEqual(paginateShopItems(sorted, 1, 3).map((item) => item.vnum), [9283, 1218, 1363]);
  assert.deepEqual(paginateShopItems(sorted, 2, 3).map((item) => item.vnum), [30089, 1270]);
});

test("shop components use formatted item labels and default page local pagination", async () => {
  const page = await readFile(new URL("../src/app/(protected)/shop/page.tsx", import.meta.url), "utf8");
  const grid = await readFile(new URL("../src/components/shop/shop-item-grid.tsx", import.meta.url), "utf8");
  const dialog = await readFile(new URL("../src/components/shop/shop-item-dialog.tsx", import.meta.url), "utf8");
  const cartDialog = await readFile(new URL("../src/components/shop/shop-cart-dialog.tsx", import.meta.url), "utf8");

  assert.match(page, /DEFAULT_SHOP_CATALOG_LIMIT/);
  assert.match(page, /sortShopItemsForDefaultPage/);
  assert.match(page, /paginateShopItems/);
  assert.match(grid, /formatShopItemName\(item\.name,\s*item\.quantity\)/);
  assert.match(dialog, /formatShopItemName\(item\.name,\s*item\.quantity\)/);
  assert.match(cartDialog, /formatShopItemName\(entry\.item\.name,\s*entry\.item\.quantity\)/);
});

test("shop pagination exposes full catalog context instead of a tiny page window", async () => {
  const page = await readFile(new URL("../src/app/(protected)/shop/page.tsx", import.meta.url), "utf8");
  const hook = await readFile(new URL("../src/hooks/use-shop.ts", import.meta.url), "utf8");
  const pagination = await readFile(new URL("../src/components/shop/shop-pagination.tsx", import.meta.url), "utf8");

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
  const priceBadge = await readFile(new URL("../src/components/shop/shop-price-badge.tsx", import.meta.url), "utf8");
  const dialog = await readFile(new URL("../src/components/shop/shop-item-dialog.tsx", import.meta.url), "utf8");
  const cartDialog = await readFile(new URL("../src/components/shop/shop-cart-dialog.tsx", import.meta.url), "utf8");

  assert.match(priceBadge, /bg-\[#071a3f\]/);
  assert.match(priceBadge, /text-\[#ffda45\]/);
  assert.match(dialog, /<ShopPriceBadge\s+amount=\{totalPrice\}/);
  assert.match(cartDialog, /<ShopPriceBadge\s+amount=\{lineTotal\}\s+size="sm"/);
  assert.match(cartDialog, /<ShopPriceBadge\s+amount=\{total\}/);
  assert.doesNotMatch(dialog, /text-\[#5c94db\]/);
  assert.doesNotMatch(cartDialog, /text-\[#5c94db\]/);
});
