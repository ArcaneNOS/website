import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];

test("accessories wiki page documents selectable accessories with live search", async () => {
  const source = await readFile(new URL("../src/app/accessories/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<Navbar \/>/);
  assert.match(source, /<Footer \/>/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /WikiSidebar/);
  assert.match(source, /WikiLiveSearchInput/);
  assert.match(source, /requireServerAuth\("\/accessories"\)/);
  assert.match(source, /getTranslations\("accessoriesGuide"\)/);
  assert.match(source, /buildWikiSidebarSections\(wikiT, "accessories"\)/);
  assert.match(source, /searchParams/);
  assert.match(source, /resolveSearchQuery/);
  assert.match(source, /filterAccessories/);
  assert.match(source, /ACCESSORY_ITEMS/);

  for (const expectedName of [
    "Antique Mask",
    "Erenia's Crafted Horn",
    "Zenas' Divine Ring",
  ]) {
    assert.match(source, new RegExp(expectedName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `missing ${expectedName}`);
  }

  for (const iconId of ["2427", "2791", "4049"]) {
    assert.match(source, new RegExp(`/assets/img/items/${iconId}\\.webp`), `missing icon ${iconId}`);
  }

  for (const expectedCopy of [
    "Reduces chance of all negative effects by 2%",
    "All attacks are increased by 4%",
    "Box from Erenia and Zenas raids",
    "Simple Raid Box of Erenia: 2.95%",
    "Legendary Raid Box of Goddess Erenia: 2.96%",
    "Simple Raid Box of Zenas: 2.86%",
    "Legendary Raid Box of Goddess Zenas: 2.86%",
    "Drop rate 1%",
  ]) {
    assert.match(source, new RegExp(expectedCopy.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `missing copy ${expectedCopy}`);
  }

  for (const removedName of [
    "Azrael's Mask",
    "Dragon Mask",
    "Miner Mask",
    "Ceremonial Helmet",
    "Precious Dragon Horn Crown",
    "Mullan Officer Hat",
    "Hat of Avalon",
    "Admiral Yi's Helmet",
    "Stygian Helmet",
    "Hoar Thunderer's Helmet",
  ]) {
    assert.doesNotMatch(source, new RegExp(removedName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `keeps higher-level accessory ${removedName}`);
  }

  for (const removedIconId of ["2825", "4680", "4966", "4197", "4625", "4961", "7532", "7529", "7528", "7534"]) {
    assert.doesNotMatch(source, new RegExp(`/assets/img/items/${removedIconId}\\.webp`), `keeps higher-level icon ${removedIconId}`);
  }

  for (const removedLevel of ["Champion Level 50", "Champion Level 80", "Champion Level 88", "Champion Level 90", "Champion Level 95", "Champion Level 97"]) {
    assert.doesNotMatch(source, new RegExp(removedLevel), `keeps higher-level requirement ${removedLevel}`);
  }

  for (const wrongName of ["Antigo Mask", "Hat of Azalon", "Zenas' Divine Rind"]) {
    assert.doesNotMatch(source, new RegExp(wrongName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `uses wrong name ${wrongName}`);
  }

  assert.doesNotMatch(source, /itemVnum/);
  assert.doesNotMatch(source, /vnum/i);
  assert.doesNotMatch(source, /source/i);
  assert.doesNotMatch(source, /Raw data/);
});

test("accessories are linked from the wiki sidebar, protected, and translated", async () => {
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middlewareSource = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /"accessories"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.accessories"\)/);
  assert.match(sidebarSectionsSource, /href: "\/accessories"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "accessories"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/accessories"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/accessories\/:path\*"/);

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wiki.sidebar.accessories, "string", `${locale} wiki.sidebar.accessories`);
    assert.ok(messages.wiki.sidebar.accessories.length > 0, `${locale} wiki.sidebar.accessories is empty`);
    assert.equal(typeof messages.accessoriesGuide.title, "string", `${locale} accessoriesGuide.title`);
    assert.equal(typeof messages.accessoriesGuide.subtitle, "string", `${locale} accessoriesGuide.subtitle`);
    assert.equal(typeof messages.accessoriesGuide.searchPlaceholder, "string", `${locale} accessoriesGuide.searchPlaceholder`);
    assert.equal(typeof messages.accessoriesGuide.noSearchResults, "string", `${locale} accessoriesGuide.noSearchResults`);
    assert.equal(typeof messages.accessoriesGuide.effectsTitle, "string", `${locale} accessoriesGuide.effectsTitle`);
    assert.equal(typeof messages.accessoriesGuide.changesTitle, "string", `${locale} accessoriesGuide.changesTitle`);
    assert.equal(typeof messages.accessoriesGuide.bestForLabel, "string", `${locale} accessoriesGuide.bestForLabel`);
    assert.equal(typeof messages.accessoriesGuide.buffLabel, "string", `${locale} accessoriesGuide.buffLabel`);
    assert.equal(typeof messages.accessoriesGuide.levelLabel, "string", `${locale} accessoriesGuide.levelLabel`);
    assert.equal(typeof messages.accessoriesGuide.acquisitionLabel, "string", `${locale} accessoriesGuide.acquisitionLabel`);
    assert.equal(typeof messages.accessoriesGuide.backLabel, "string", `${locale} accessoriesGuide.backLabel`);
  }
});
