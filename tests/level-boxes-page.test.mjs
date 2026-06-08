import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];

test("level boxes wiki page documents level box quest gates and equipment scaling", async () => {
  const source = await readFile(new URL("../src/app/level-boxes/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<Navbar \/>/);
  assert.match(source, /<Footer \/>/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /WikiSidebar/);
  assert.match(source, /requireServerAuth\("\/level-boxes"\)/);
  assert.match(source, /getTranslations\("levelBoxesGuide"\)/);
  assert.match(source, /buildWikiSidebarSections\(wikiT, "levelBoxes"\)/);
  assert.match(source, /WikiShellPopover/);
  assert.match(source, /LEVEL_BOX_SHELLS/);
  assert.match(source, /EQUIPMENT_SCALING/);
  assert.match(source, /getShellGroup\("secondary"\)/);
  assert.match(source, /getShellGroup\("armor"\)/);
  assert.doesNotMatch(
    source.slice(source.indexOf("const LEVEL_BOX_SHELLS"), source.indexOf("function getShellGroup")),
    /Wands receive Anti Magic Disorder/,
  );
  assert.ok(
    source.indexOf('<SectionHeading icon={Gauge} title={t("scalingTitle")} />') < source.indexOf('<section id="level-boxes"'),
    "equipment scaling should render before level boxes",
  );
  assert.ok(
    source.indexOf('["equipment-scaling", labels.scaling]') < source.indexOf('["level-boxes", labels.boxes]'),
    "table of contents should put scaling before level boxes",
  );
  assert.match(source, /Glacernon Equipment Box/);
  assert.match(source, /Graham Equipment Box/);
  assert.match(source, /R6\+8/);
  assert.match(source, /Critical Damage \+45%/);
  assert.match(source, /Glacernon/);
  assert.match(source, /Go to Rudin Albisco!/);
  assert.match(source, /Talk to Rudin Albisco when you have 1 Latheore's Egg/);
  assert.match(source, /Angels vs\. Demons 27/);
  assert.match(source, /Tell Graham the result/);
  assert.match(source, /Conversation with Crusader Graham/);
  assert.match(source, /Anti Magic Disorder/);
  assert.match(source, /MAGE_MAIN_WEAPON_SHELL_RULE/);
  assert.match(source, /includeMageWandRule/);
  assert.match(source, /getShellGroup\("main", set\.className === "Mage"\)/);
  assert.match(source, /capLevel: 74/);
  assert.match(source, /Great Leader's Cut Sword/);
  assert.match(source, /Orc Warchief's Sword/);
  assert.match(source, /Katol's Bracelet/);
  assert.match(source, /1\.92% per level/);
  assert.match(source, /2\.36% per level/);
  assert.match(source, /0% per level/);
  assert.doesNotMatch(source, /StarterPackSection/);
  assert.doesNotMatch(source, /Starter pack/);
  assert.doesNotMatch(source, /starter-pack/);
  assert.doesNotMatch(source, /STARTER_SHELLS/);
  assert.doesNotMatch(source, /R7\+7/);
  assert.doesNotMatch(source, /Critical Damage \+35%/);
  assert.doesNotMatch(source, /id="shell-presets"/);
  assert.doesNotMatch(source, /ShellPresetCard/);
  assert.doesNotMatch(source, /function ShellPopover/);
  assert.doesNotMatch(source, /ReactNode/);
  assert.doesNotMatch(source, /t\("shellsTitle"\)/);
  assert.doesNotMatch(source, /toc\.shells/);
  assert.doesNotMatch(source, /group-hover\/shell/);
  assert.doesNotMatch(source, /<Sparkles size=\{13\}/);
  assert.doesNotMatch(source, /source/i);
  assert.doesNotMatch(source, /Raw data/);
});

test("shell popover closes on outside click and when another popover opens", async () => {
  const source = await readFile(new URL("../src/components/wiki/wiki-shell-popover.tsx", import.meta.url), "utf8");

  assert.match(source, /"use client"/);
  assert.match(source, /SHELL_POPOVER_SELECTOR/);
  assert.match(source, /<details/);
  assert.match(source, /<summary/);
  assert.match(source, /aria-label=\{shellLabel\}/);
  assert.match(source, /block cursor-pointer list-none/);
  assert.match(source, /group-open\/shell/);
  assert.match(source, /data-shell-popover="level-box-shell"/);
  assert.match(source, /document\.addEventListener\("pointerdown"/);
  assert.match(source, /document\.removeEventListener\("pointerdown"/);
  assert.match(source, /!details\.contains\(event\.target\)/);
  assert.match(source, /details\.open = false/);
  assert.match(source, /querySelectorAll<HTMLDetailsElement>\(SHELL_POPOVER_SELECTOR\)/);
  assert.match(source, /onToggle=\{closeOtherPopovers\}/);
});

test("level boxes are linked from the wiki sidebar, protected, and translated", async () => {
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middlewareSource = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /"levelBoxes"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.levelBoxes"\)/);
  assert.match(sidebarSectionsSource, /href: "\/level-boxes"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "levelBoxes"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/level-boxes"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/level-boxes\/:path\*"/);

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wiki.sidebar.levelBoxes, "string", `${locale} wiki.sidebar.levelBoxes`);
    assert.ok(messages.wiki.sidebar.levelBoxes.length > 0, `${locale} wiki.sidebar.levelBoxes is empty`);
    assert.equal(typeof messages.levelBoxesGuide.title, "string", `${locale} levelBoxesGuide.title`);
    assert.equal(typeof messages.levelBoxesGuide.subtitle, "string", `${locale} levelBoxesGuide.subtitle`);
    assert.equal(typeof messages.levelBoxesGuide.boxesTitle, "string", `${locale} levelBoxesGuide.boxesTitle`);
    assert.equal(typeof messages.levelBoxesGuide.questTitle, "string", `${locale} levelBoxesGuide.questTitle`);
    assert.equal(typeof messages.levelBoxesGuide.questObjectiveLabel, "string", `${locale} levelBoxesGuide.questObjectiveLabel`);
    assert.equal(typeof messages.levelBoxesGuide.questRewardLabel, "string", `${locale} levelBoxesGuide.questRewardLabel`);
    assert.equal(typeof messages.levelBoxesGuide.scalingTitle, "string", `${locale} levelBoxesGuide.scalingTitle`);
    assert.equal(typeof messages.levelBoxesGuide.shellsTitle, "string", `${locale} levelBoxesGuide.shellsTitle`);
    assert.equal(typeof messages.levelBoxesGuide.backLabel, "string", `${locale} levelBoxesGuide.backLabel`);
  }
});
