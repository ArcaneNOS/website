import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];

test("arena wiki page documents arena rules in the shared public wiki layout", async () => {
  const source = await readFile(new URL("../../src/app/(wiki)/arena/page.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(source, /requireServerAuth/);
  assert.match(source, /getTranslations\("arenaGuide"\)/);
  assert.match(source, /activeItem="arena"/);
  assert.match(source, /<WikiPageShell\b/);
  assert.match(source, /<WikiToc\b/);
  assert.match(source, /ARENA_TYPES/);
  assert.match(source, /normalCooldown/);
  assert.match(source, /normalEntry/);
  assert.match(source, /normalPets/);
  assert.match(source, /normalDamageReduction/);
  assert.match(source, /gloryOfficial/);
  assert.match(source, /gloryParty/);
  assert.match(source, /familyParty/);
  assert.match(source, /familyRestriction/);
  assert.doesNotMatch(source, /normalFamily/);
  assert.doesNotMatch(source, /gloryFamily/);
  assert.doesNotMatch(source, /familyDamageReduction/);
  assert.doesNotMatch(source, /source/i);
  assert.doesNotMatch(source, /raw/i);
});

test("arena guide is linked from the public wiki sidebar and translated", async () => {
  const sidebarSectionsSource = await readFile(new URL("../../src/features/wiki/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middlewareSource = await readFile(new URL("../../src/middleware.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /"arena"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.arena"\)/);
  assert.match(sidebarSectionsSource, /href: "\/arena"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "arena"/);
  assert.doesNotMatch(middlewareSource, /"\/arena"/);
  assert.doesNotMatch(middlewareSource, /"\/arena\/:path\*"/);

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wiki.sidebar.arena, "string", `${locale} wiki.sidebar.arena`);
    assert.equal(typeof messages.arenaGuide.title, "string", `${locale} arenaGuide.title`);
    assert.equal(typeof messages.arenaGuide.normalTitle, "string", `${locale} arenaGuide.normalTitle`);
    assert.equal(typeof messages.arenaGuide.gloryTitle, "string", `${locale} arenaGuide.gloryTitle`);
    assert.equal(typeof messages.arenaGuide.familyTitle, "string", `${locale} arenaGuide.familyTitle`);
    assert.equal(typeof messages.arenaGuide.normalDamageReduction, "string", `${locale} arenaGuide.normalDamageReduction`);
    assert.equal(typeof messages.arenaGuide.familyRestriction, "string", `${locale} arenaGuide.familyRestriction`);
  }
});
