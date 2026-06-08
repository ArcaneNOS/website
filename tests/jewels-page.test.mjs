import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const locales = ["en", "fr", "it", "es", "de", "ru", "pl", "cs"];

test("jewels wiki page documents below-C30 jewelry with live search and concrete drops", async () => {
  const source = await readFile(new URL("../src/app/jewels/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<Navbar\s*\/>/);
  assert.match(source, /<Footer\s*\/>/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /WikiSidebar/);
  assert.match(source, /WikiLiveSearchInput/);
  assert.match(source, /requireServerAuth\("\/jewels"\)/);
  assert.match(source, /getTranslations\("jewelsGuide"\)/);
  assert.match(source, /buildWikiSidebarSections\(wikiT, "jewels"\)/);
  assert.match(source, /searchParams/);
  assert.match(source, /resolveSearchQuery/);
  assert.match(source, /filterJewels/);
  assert.match(source, /JEWEL_ITEMS/);

  for (const name of [
    "Ancient Diamond Necklace",
    "Ancient Diamond Ring",
    "Ancient Diamond Bracelet",
    "Kertos' Collar",
    "Grail's Ring",
    "Katol's Bracelet",
  ]) {
    assert.match(source, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }

  for (const drop of [
    "Simple Raid Box of Dark Castra",
    "Legendary Raid Box of Dark Castra",
    "Weak Deathwitch in Shanera Dungeon -3",
    "Deathwitch in Shanera Dungeon -3",
    "Strong Deathwitch in Shanera Dungeon -4",
    "Hell Knight in Hell's Gate 4",
    "Archtheridon Hellduke in Heaven's Gate 4",
    "Quest reward: Glacernon",
    "Go to Rudin Albisco!",
    "Glacernon Equipment Box x1",
  ]) {
    assert.match(source, new RegExp(drop.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }

  for (const icon of ["312.webp", "313.webp", "314.webp", "2440.webp", "2438.webp", "2436.webp"]) {
    assert.match(source, new RegExp(`/assets/img/items/${icon}`));
  }

  assert.match(source, /Attack damage is increased by 25/);
  assert.match(source, /Defence is increased by 14/);
  assert.match(source, /All element energies are increased by 24/);
  assert.match(source, /Magic defence is increased by 40/);
  assert.match(source, /Melee defence is increased by 40/);
  assert.match(source, /Ranged defence is increased by 40/);

  assert.doesNotMatch(source, /itemVnum|vnum|raw data|source/i);
});

test("jewels are linked from the wiki sidebar, protected, and translated", async () => {
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middlewareSource = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /"jewels"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.jewels"\)/);
  assert.match(sidebarSectionsSource, /href: "\/jewels"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "jewels"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/jewels"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/jewels\/:path\*"/);

  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wiki.sidebar.jewels, "string", `${locale} wiki.sidebar.jewels`);
    assert.ok(messages.wiki.sidebar.jewels.length > 0, `${locale} wiki.sidebar.jewels is empty`);

    for (const key of [
      "eyebrow",
      "title",
      "subtitle",
      "searchPlaceholder",
      "noSearchResults",
      "itemsLabel",
      "levelLabel",
      "typeLabel",
      "dropsTitle",
      "effectsTitle",
      "notesTitle",
      "backLabel",
      "toc.ancient",
      "toc.kertos",
    ]) {
      assert.equal(typeof key.split(".").reduce((current, part) => current?.[part], messages.jewelsGuide), "string", `${locale} jewelsGuide.${key}`);
    }
  }
});
