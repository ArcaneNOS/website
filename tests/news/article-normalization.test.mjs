import test from "node:test";
import assert from "node:assert/strict";

import { normalizeArticle } from "../../src/features/news/article-normalization.ts";
import { normalizeUser } from "../../src/features/auth/user-normalization.ts";

test("normalizes non-array article tags into a safe string array", () => {
  const article = normalizeArticle({
    id: 10,
    title: "Arcane Launch",
    summary: null,
    content: "Launch details",
    image: null,
    author: "Admin",
    publishedAt: "2026-05-29",
    tags: "launch, arcane, , release",
  });

  assert.deepEqual(article.tags, ["launch", "arcane", "release"]);
});

test("normalizes missing article tags into an empty array", () => {
  const article = normalizeArticle({
    id: "11",
    title: "Maintenance",
    summary: "Server maintenance",
    content: null,
    image: null,
    author: "Admin",
    publishedAt: "2026-05-29",
  });

  assert.deepEqual(article.tags, []);
});

test("normalizes missing user characters into an empty array", () => {
  const user = normalizeUser({
    accountId: 7,
    accountName: "Admin",
    email: null,
  });

  assert.deepEqual(user?.characters, []);
});

test("normalizes user characters from backend values", () => {
  const user = normalizeUser({
    accountId: "7",
    accountName: "Admin",
    email: null,
    authority: "User",
    coins: "25",
    characters: [
      {
        id: "10",
        name: "Mage",
        level: "99",
        class: "Mage",
        gender: null,
        heroLevel: "60",
        reputation: "1234",
        accountId: "7",
        accountName: "Admin",
        isLinkedAccount: false,
      },
      {
        id: "11",
        name: "AltMage",
        level: "80",
        class: "Mage",
        gender: null,
        heroLevel: "20",
        reputation: "400",
        accountId: "8",
        accountName: "AdminAlt",
        isLinkedAccount: true,
      },
    ],
  });

  assert.equal(user?.characters[0]?.id, 10);
  assert.equal(user?.characters[0]?.level, 99);
  assert.equal(user?.characters[0]?.heroLevel, 60);
  assert.equal(user?.characters[0]?.accountId, 7);
  assert.equal(user?.characters[0]?.accountName, "Admin");
  assert.equal(user?.characters[0]?.isLinkedAccount, false);
  assert.equal(user?.characters[1]?.id, 11);
  assert.equal(user?.characters[1]?.accountId, 8);
  assert.equal(user?.characters[1]?.accountName, "AdminAlt");
  assert.equal(user?.characters[1]?.isLinkedAccount, true);
});
