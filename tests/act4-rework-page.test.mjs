import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];

test("Act 4 rework wiki page presents the PDF and server configuration mechanics", async () => {
  const source = await readFile(new URL("../src/app/act4-rework/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<Navbar \/>/);
  assert.match(source, /<Footer \/>/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /WikiSidebar/);
  assert.match(source, /requireServerAuth\("\/act4-rework"\)/);
  assert.match(source, /getTranslations\("act4ReworkGuide"\)/);
  assert.match(source, /buildWikiSidebarSections\(wikiT, "act4Rework"\)/);
  assert.match(source, /A4_REWORK_OVERVIEW/);
  assert.match(source, /Delete portal to unknown land/);
  assert.match(source, /Block rewards for killing an alt/);
  assert.match(source, /Average KDA points/);
  assert.match(source, /maximum: "60,000"/);
  assert.match(source, /pve: "15"/);
  assert.match(source, /pvp: "300"/);
  assert.match(source, /reset: "05:00"/);
  assert.match(source, /Angel's Lingering Soul/);
  assert.match(source, /Demon's Lingering Soul/);
  assert.match(source, /Resistance 13% -> 10%/);
  assert.match(source, /Dodge \+184 -> \+94/);
  assert.match(source, /Hit rate \+184 -> \+94/);
  assert.match(source, /Skytaker/);
  assert.match(source, /Helltaker/);
  assert.match(source, /damage against players of the Demon faction by 10%/);
  assert.match(source, /damage against players of the Angel faction by 10%/);
  assert.match(source, /Movement speed \+1/);
  assert.match(source, /Top 1/);
  assert.match(source, /Top 21-50/);
  assert.match(source, /orange token x10/);
  assert.match(source, /PvP damage in Glacernon \+1%/);
  assert.match(source, /Damage taken in Glacernon -1%/);
  assert.match(source, /monthly reset/);
  assert.doesNotMatch(source, /source/i);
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
    assert.equal(typeof messages.act4ReworkGuide.overviewTitle, "string", `${locale} act4ReworkGuide.overviewTitle`);
    assert.equal(typeof messages.act4ReworkGuide.pointsTitle, "string", `${locale} act4ReworkGuide.pointsTitle`);
    assert.equal(typeof messages.act4ReworkGuide.itemsTitle, "string", `${locale} act4ReworkGuide.itemsTitle`);
    assert.equal(typeof messages.act4ReworkGuide.craftingTitle, "string", `${locale} act4ReworkGuide.craftingTitle`);
    assert.equal(typeof messages.act4ReworkGuide.rankingTitle, "string", `${locale} act4ReworkGuide.rankingTitle`);
    assert.equal(typeof messages.act4ReworkGuide.effectsTitle, "string", `${locale} act4ReworkGuide.effectsTitle`);
    assert.equal(typeof messages.act4ReworkGuide.backLabel, "string", `${locale} act4ReworkGuide.backLabel`);
  }
});
