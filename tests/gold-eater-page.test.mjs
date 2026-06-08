import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];

test("Fortuna's wheel wiki page presents the wheel rewards and Crusader partner notes", async () => {
  const source = await readFile(new URL("../src/app/gold-eater/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<Navbar \/>/);
  assert.match(source, /<Footer \/>/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /WikiSidebar/);
  assert.match(source, /requireServerAuth\("\/gold-eater"\)/);
  assert.match(source, /getTranslations\("goldEaterGuide"\)/);
  assert.match(source, /buildWikiSidebarSections\(wikiT, "goldEater"\)/);
  assert.match(source, /GOLD_EATER_REWARDS/);
  assert.match(source, /spinGoldCost: "1,000,000"/);
  assert.match(source, /jackpotChance: "0\.5%"/);
  assert.match(source, /itemVnum: 2330/);
  assert.match(source, /itemVnum: 5880/);
  assert.match(source, /itemVnum: 2339/);
  assert.match(source, /itemVnum: 30019/);
  assert.match(source, /itemVnum: 30018/);
  assert.match(source, /chance: "10\.41%"/);
  assert.match(source, /chance: "9\.54%"/);
  assert.match(source, /chance: "1\.13%"/);
  assert.match(source, /chance: "0\.50%"/);
  for (const iconId of ["2644", "2645", "2646", "2647", "2742", "2755", "2733", "2752", "2753", "2743", "9001", "9002", "9003"]) {
    assert.match(source, new RegExp(`/assets/img/items/${iconId}\\.webp`), `missing corrected icon ${iconId}`);
  }
  for (const wrongPath of ["2330", "2331", "2332", "2333", "5880", "2805", "2806", "2807", "2812", "2815", "284"]) {
    assert.doesNotMatch(source, new RegExp(`/assets/img/items/${wrongPath}\\.webp`), `uses vnum as icon path ${wrongPath}`);
  }
  for (const expectedName of [
    "Equipment Protection Scroll",
    "Release Scroll",
    "Lower SP Protection Scroll",
    "Higher SP Protection Scroll",
    "Amulet of Reinforcement",
    "Flame Crystal",
    "Soul Revival Stone",
  ]) {
    assert.match(source, new RegExp(expectedName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `missing resolved name ${expectedName}`);
  }
  for (const wrongName of [
    "Yellow Lily in Blue Pot",
    "Yellow Lily in Terracotta Pot",
    "Magic Egg",
    "Piece of Chocolate",
    "Bow of Life",
    "Ebosi",
    "Mimi's Medal",
  ]) {
    assert.doesNotMatch(source, new RegExp(wrongName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `uses stale name ${wrongName}`);
  }
  assert.match(source, /Seina Reiya Partner Bead/);
  assert.match(source, /Crusader Partner/);
  assert.match(source, /Take statistics from Leona/);
  assert.match(source, /3% probability/);
  assert.doesNotMatch(source, /after wearing the SPP/);
  assert.doesNotMatch(source, /SPP/);
  assert.match(source, /reduced by 80%/);
  assert.match(source, /\/assets\/wiki\/gold-eater\/crusader-partner\.png/);
  assert.match(source, /\/assets\/wiki\/gold-eater\/crusader-icon\.png/);
  assert.match(source, /\/assets\/wiki\/gold-eater\/crusader-effect\.png/);
  assert.match(source, /chanceLabel/);
  assert.doesNotMatch(source, /vnumLabel/);
  assert.doesNotMatch(source, /labels\.weightLabel/);
  assert.doesNotMatch(source, /source/i);
  assert.doesNotMatch(source, /Raw data/);
});

test("Fortuna's wheel is linked from the wiki sidebar, protected, translated, and has extracted PDF assets", async () => {
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middlewareSource = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /WikiSidebarActiveItem = "introduction" \| "quests" \| "passives" \| "raidBoxes" \| "sealMechanics" \| "communityQuests" \| "akamurCoupons" \| "goldEater"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.goldEater"\)/);
  assert.match(sidebarSectionsSource, /href: "\/gold-eater"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "goldEater"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/gold-eater"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/gold-eater\/:path\*"/);

  for (const assetName of ["crusader-partner.png", "crusader-icon.png", "crusader-effect.png"]) {
    await access(new URL(`../public/assets/wiki/gold-eater/${assetName}`, import.meta.url));
  }

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wiki.sidebar.goldEater, "string", `${locale} wiki.sidebar.goldEater`);
    assert.equal(messages.wiki.sidebar.goldEater, "Fortuna's wheel", `${locale} wiki.sidebar.goldEater`);
    assert.equal(typeof messages.goldEaterGuide.title, "string", `${locale} goldEaterGuide.title`);
    assert.equal(messages.goldEaterGuide.title, "Fortuna's wheel", `${locale} goldEaterGuide.title`);
    assert.equal(typeof messages.goldEaterGuide.subtitle, "string", `${locale} goldEaterGuide.subtitle`);
    assert.match(messages.goldEaterGuide.subtitle, /Fortuna's wheel/, `${locale} goldEaterGuide.subtitle names Fortuna's wheel`);
    assert.equal(typeof messages.goldEaterGuide.wheelTitle, "string", `${locale} goldEaterGuide.wheelTitle`);
    assert.equal(typeof messages.goldEaterGuide.rewardsTitle, "string", `${locale} goldEaterGuide.rewardsTitle`);
    assert.equal(typeof messages.goldEaterGuide.partnerTitle, "string", `${locale} goldEaterGuide.partnerTitle`);
    assert.equal(typeof messages.goldEaterGuide.effectsTitle, "string", `${locale} goldEaterGuide.effectsTitle`);
    assert.equal(typeof messages.goldEaterGuide.backLabel, "string", `${locale} goldEaterGuide.backLabel`);
  }
});
