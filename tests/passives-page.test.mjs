import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];
const devilsEnvoyImageSha256 = "df3de24102e9547cb22ba32f32e1565234eb34cf9cb7e913992c03b821541198";

test("passives wiki page presents the first pact passives with NPC and correct material images", async () => {
  const source = await readFile(new URL("../src/app/passives/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<Navbar \/>/);
  assert.match(source, /<Footer \/>/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /WikiSidebar/);
  assert.match(source, /requireServerAuth\("\/passives"\)/);
  assert.match(source, /getTranslations\("passivesGuide"\)/);
  assert.match(source, /buildWikiSidebarSections\(wikiT, "passives"\)/);

  assert.match(source, /Devil's Envoy/);
  assert.match(source, /\/assets\/img\/npcs\/378\.png/);
  assert.match(source, /NosVille/);
  assert.match(source, /145/);
  assert.match(source, /63/);
  assert.doesNotMatch(source, /map_npc_id/);
  assert.doesNotMatch(source, /npc_30001_recipes\.yaml/);
  assert.doesNotMatch(source, /sourceTitle/);
  assert.doesNotMatch(source, /Source:/);
  assert.doesNotMatch(source, /NPC #/);
  assert.doesNotMatch(source, /npc\.vnum/);

  const devilsEnvoyImage = await readFile(new URL("../public/assets/img/npcs/378.png", import.meta.url));
  assert.equal(createHash("sha256").update(devilsEnvoyImage).digest("hex"), devilsEnvoyImageSha256);
  await access(new URL("../public/assets/img/maps/1.png", import.meta.url));

  assert.match(source, /NosVille Strength/);
  assert.match(source, /Desert Strength/);
  assert.match(source, /\/assets\/img\/items\/31052\.webp/);
  assert.doesNotMatch(source, /Pact with the devil - NosVille/);
  assert.doesNotMatch(source, /Pact with the devil - Desert/);
  assert.doesNotMatch(source, /itemIconUrl: "\/assets\/img\/items\/31010\.webp"/);
  assert.doesNotMatch(source, /itemIconUrl: "\/assets\/img\/items\/31011\.webp"/);
  assert.doesNotMatch(source, /\/assets\/img\/items\/31000\.webp/);
  assert.doesNotMatch(source, /\/assets\/img\/items\/30027\.webp/);
  assert.doesNotMatch(source, /#\{material\.vnum\}/);
  assert.doesNotMatch(source, /x1 - #/);
  assert.doesNotMatch(source, /#\{passive\.itemVnum\}/);
  assert.doesNotMatch(source, /passive\.outputName/);
  assert.match(source, /alt=\{passive\.title\}/);
  assert.match(source, /{passive\.title}\s*<\/h2>/);
  await access(new URL("../public/assets/img/items/31052.webp", import.meta.url));

  for (const imageVnum of [388, 3209, 284, 285, 3210, 286, 1028, 1046, 1044, 1058, 2049, 2034]) {
    assert.match(source, new RegExp(`/assets/img/npcs/${imageVnum}\\.png`));
    await access(new URL(`../public/assets/img/npcs/${imageVnum}.png`, import.meta.url));
  }

  for (const material of [
    "Little Chicken King",
    "Little Cuby",
    "Little Ginseng",
    "Little Castra",
    "Little Spider",
    "Little Slade",
    "Little Ibrahim",
    "Little Kertos",
    "Little Valakus",
    "Little Grenigas",
    "Little Glacerus",
    "Little Draco",
  ]) {
    assert.match(source, new RegExp(material));
  }

  for (const effect of [
    "Skill cooldowns are reduced by 5%",
    "Water resistance is increased by 5",
    "Dark resistance is increased by 5",
    "Fire resistance is increased by 5",
    "Light resistance is increased by 5",
    "Movement speed is increased by 1",
    "Magic attacks are increased by 80",
    "All attacks are increased by 50",
    "Damage taken is reduced by 8%",
    "Critical chance is increased by 3%",
    "Critical damage is increased by 15%",
  ]) {
    assert.match(source, new RegExp(effect.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("passives are linked from the wiki sidebar and translated in every locale", async () => {
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /WikiSidebarActiveItem = "introduction" \| "quests" \| "passives"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.passives"\)/);
  assert.match(sidebarSectionsSource, /href: "\/passives"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "passives"/);

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wiki.sidebar.passives, "string", `${locale} wiki.sidebar.passives`);
    assert.ok(messages.wiki.sidebar.passives.length > 0, `${locale} wiki.sidebar.passives is empty`);
    assert.equal(typeof messages.passivesGuide.title, "string", `${locale} passivesGuide.title`);
    assert.equal(typeof messages.passivesGuide.npcTitle, "string", `${locale} passivesGuide.npcTitle`);
    assert.equal(typeof messages.passivesGuide.materialsTitle, "string", `${locale} passivesGuide.materialsTitle`);
    assert.equal(typeof messages.passivesGuide.effectsTitle, "string", `${locale} passivesGuide.effectsTitle`);
    assert.equal(messages.passivesGuide.sourceTitle, undefined, `${locale} passivesGuide.sourceTitle should not be used`);
  }
});
