import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];

test("Act 4 rework wiki page presents only the server crafting exchanges", async () => {
  const source = await readFile(new URL("../src/app/act4-rework/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<WikiPageShell\b/);
  assert.match(source, /<WikiToc\b/);
  assert.match(source, /requireServerAuth\("\/act4-rework"\)/);
  assert.match(source, /getTranslations\("act4ReworkGuide"\)/);
  assert.match(source, /activeItem="act4Rework"/);
  assert.match(source, /ACT4_CRAFTING_SIDES/);
  assert.match(source, /craftingNpc: "Aurelius Roshu"/);
  assert.match(source, /Citadel \(Angel\)/);
  assert.match(source, /Citadel \(Demon\)/);
  assert.match(source, /position: "X 40 \/ Y 49"/);
  assert.match(source, /Angel's Lingering Soul/);
  assert.match(source, /Demon's Lingering Soul/);
  assert.match(source, /Angel Wings/);
  assert.match(source, /Devil Wings/);
  assert.match(source, /Archangel Wings/);
  assert.match(source, /Archdaemon Wings/);
  assert.match(source, /Ice Flower/);
  assert.match(source, /outputIconId: 2451/);
  assert.match(source, /Dragon Health Potion/);
  assert.match(source, /outputIconId: 4607/);
  assert.match(source, /Blue Iced Onyx/);
  assert.match(source, /outputIconId: 32609/);
  assert.match(source, /materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 10, outputName: "Blue Iced Onyx", outputIconId: 32609, outputQuantity: 1/);
  assert.doesNotMatch(source, /materialName: "Demon's Lingering Soul", materialIconId: 30024, materialQuantity: 10, outputName: "Golden Wings"/);
  assert.match(source, /Onyx Wings/);
  assert.match(source, /outputIconId: 2731/);
  assert.match(source, /Tattoo Safeguard Scroll/);
  assert.match(source, /outputIconId: 4274/);
  assert.match(source, /Rune of Fortune Scroll/);
  assert.match(source, /outputIconId: 4278/);
  assert.match(source, /Fafnir's Bugle/);
  assert.match(source, /outputIconId: 2914/);
  assert.match(source, /Skytaker Title/);
  assert.match(source, /Helltaker Title/);
  assert.match(source, /materialQuantity: 999/);
  assert.match(source, /Kill Angel faction players in Act 4/);
  assert.match(source, /Kill Demon faction players in Act 4/);
  assert.ok(source.indexOf("Angel Side") < source.indexOf("Demon Side"), "Angel crafting should render before Demon crafting");

  const angelSideHeader = source.match(/side: "Angel Side"[\s\S]*?recipes:/)?.[0] ?? "";
  const demonSideHeader = source.match(/side: "Demon Side"[\s\S]*?recipes:/)?.[0] ?? "";
  assert.match(angelSideHeader, /materialName: "Demon's Lingering Soul"/);
  assert.match(angelSideHeader, /materialIconId: 30024/);
  assert.match(angelSideHeader, /acquisition: "Kill Demon faction players in Act 4\."/);
  assert.match(demonSideHeader, /materialName: "Angel's Lingering Soul"/);
  assert.match(demonSideHeader, /materialIconId: 30023/);
  assert.match(demonSideHeader, /acquisition: "Kill Angel faction players in Act 4\."/);

  assert.doesNotMatch(source, /A4_REWORK_OVERVIEW/);
  assert.doesNotMatch(source, /POINT_GENERATION/);
  assert.doesNotMatch(source, /ITEM_REWORK/);
  assert.doesNotMatch(source, /RANKING_REWARDS/);
  assert.doesNotMatch(source, /MONTHLY_EFFECTS/);
  assert.doesNotMatch(source, /Delete portal/);
  assert.doesNotMatch(source, /Average KDA/);
  assert.doesNotMatch(source, /Resistance 13%/);
  assert.doesNotMatch(source, /PvP damage in Glacernon/);
  assert.doesNotMatch(source, /Damage taken in Glacernon/);
  assert.doesNotMatch(source, /monthly reset/);
  assert.doesNotMatch(source, /8773/);
  assert.doesNotMatch(source, /8774/);
  assert.doesNotMatch(source, /Berios/);
  assert.doesNotMatch(source, /Morcos/);
  assert.doesNotMatch(source, /Golden equipment box/);
  assert.doesNotMatch(source, /Blue equipment box/);
  assert.doesNotMatch(source, /Horn material/);
  assert.doesNotMatch(source, /White Act 4 wing item/);
  assert.doesNotMatch(source, /Dark Act 4 wing item/);
  assert.doesNotMatch(source, /labels\.quantityLabel/);
  assert.doesNotMatch(source, /side\.recipes\.length/);
  assert.doesNotMatch(source, /Raw data/);
});

test("Act 4 rework is linked from the wiki sidebar, protected, and translated", async () => {
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middlewareSource = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /"act4Rework"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.act4Rework"\)/);
  assert.match(sidebarSectionsSource, /href: "\/act4-rework"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "act4Rework"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/act4-rework"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/act4-rework\/:path\*"/);

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wiki.sidebar.act4Rework, "string", `${locale} wiki.sidebar.act4Rework`);
    assert.ok(messages.wiki.sidebar.act4Rework.length > 0, `${locale} wiki.sidebar.act4Rework is empty`);
    assert.equal(typeof messages.act4ReworkGuide.title, "string", `${locale} act4ReworkGuide.title`);
    assert.equal(typeof messages.act4ReworkGuide.subtitle, "string", `${locale} act4ReworkGuide.subtitle`);
    assert.equal(typeof messages.act4ReworkGuide.craftingTitle, "string", `${locale} act4ReworkGuide.craftingTitle`);
    assert.equal(typeof messages.act4ReworkGuide.npcLabel, "string", `${locale} act4ReworkGuide.npcLabel`);
    assert.equal(typeof messages.act4ReworkGuide.mapLabel, "string", `${locale} act4ReworkGuide.mapLabel`);
    assert.equal(typeof messages.act4ReworkGuide.positionLabel, "string", `${locale} act4ReworkGuide.positionLabel`);
    assert.equal(typeof messages.act4ReworkGuide.acquisitionLabel, "string", `${locale} act4ReworkGuide.acquisitionLabel`);
    assert.equal(typeof messages.act4ReworkGuide.materialLabel, "string", `${locale} act4ReworkGuide.materialLabel`);
    assert.equal(typeof messages.act4ReworkGuide.outputLabel, "string", `${locale} act4ReworkGuide.outputLabel`);
    assert.equal(typeof messages.act4ReworkGuide.backLabel, "string", `${locale} act4ReworkGuide.backLabel`);
    assert.equal(typeof messages.act4ReworkGuide.toc.crafting, "string", `${locale} act4ReworkGuide.toc.crafting`);
    assert.equal(messages.act4ReworkGuide.overviewTitle, undefined, `${locale} act4ReworkGuide.overviewTitle should not be used`);
    assert.equal(messages.act4ReworkGuide.pointsTitle, undefined, `${locale} act4ReworkGuide.pointsTitle should not be used`);
    assert.equal(messages.act4ReworkGuide.itemsTitle, undefined, `${locale} act4ReworkGuide.itemsTitle should not be used`);
    assert.equal(messages.act4ReworkGuide.rankingTitle, undefined, `${locale} act4ReworkGuide.rankingTitle should not be used`);
    assert.equal(messages.act4ReworkGuide.effectsTitle, undefined, `${locale} act4ReworkGuide.effectsTitle should not be used`);
    assert.equal(messages.act4ReworkGuide.quantityLabel, undefined, `${locale} act4ReworkGuide.quantityLabel should not be used`);
  }
});
