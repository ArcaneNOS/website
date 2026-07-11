import type { Metadata } from "next";

export const SITE_URL = "https://arcanegn.com";
export const SITE_NAME = "Arcane";
export const DEFAULT_TITLE = "Arcane - NosTale Private Server";
export const DEFAULT_DESCRIPTION =
  "Arcane is a fresh NosTale private server with faster progression, active raids and PvP, a fair shop, live rankings, and detailed player guides.";
export const SOCIAL_IMAGE = "/assets/header.webp";

type SeoPage = {
  title: string;
  description: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly";
};

export const SEO_PAGES = {
  "/": {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    priority: 1,
    changeFrequency: "daily",
  },
  "/wiki": {
    title: "Arcane Wiki - NosTale Guides and Live Server Values",
    description: "Browse Arcane's NosTale guides, live server rates, progression routes, raid systems, equipment details, events, and current gameplay values.",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  "/server-differences": {
    title: "Server Differences - Rates, Progression and Systems",
    description: "Compare Arcane's NosTale server rates, progression changes, permanent systems, economy rules, and quality-of-life improvements.",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  "/progression": {
    title: "Progression Guide - Levels, Equipment and Specialists",
    description: "Follow the Arcane progression route from a new character through levels, equipment upgrades, specialists, raids, and endgame activities.",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  "/starter-packs": {
    title: "Starter Packs Guide",
    description: "See what Arcane starter packs contain, how to claim them, and which early-game items help a new NosTale character progress.",
    priority: 0.8,
    changeFrequency: "weekly",
  },
  "/specialists": {
    title: "Specialist Cards Progression Guide",
    description: "Learn how specialist cards, job levels, upgrades, perfection, and specialist progression work on the Arcane NosTale server.",
    priority: 0.8,
    changeFrequency: "weekly",
  },
  "/raids": {
    title: "Raids Guide - Entry, Rewards and Progression",
    description: "Find Arcane raid entry requirements, team rules, rewards, progression routes, and the systems that differ from standard NosTale.",
    priority: 0.8,
    changeFrequency: "weekly",
  },
  "/raid-boxes": {
    title: "Raid Boxes and Rewards Guide",
    description: "Check Arcane raid box rewards, guaranteed drops, random reward pools, and the raids that provide each box.",
    priority: 0.8,
    changeFrequency: "weekly",
  },
  "/shops-and-crafting": {
    title: "Shops and Crafting Guide",
    description: "Find important Arcane NPC shops, crafting recipes, materials, currencies, and the fastest routes to required NosTale items.",
    priority: 0.8,
    changeFrequency: "weekly",
  },
  "/gold-and-drops": {
    title: "Gold and Drop Rates Guide",
    description: "Understand Arcane gold generation, monster drops, server drop rates, farming rules, and the systems protecting the game economy.",
    priority: 0.8,
    changeFrequency: "weekly",
  },
  "/quests": {
    title: "Quests Guide",
    description: "Follow Arcane quest routes, requirements, objectives, item drops, and rewards with values matched to the live NosTale server.",
    priority: 0.8,
    changeFrequency: "weekly",
  },
  "/act-6-1": {
    title: "Act 6.1 Progression Guide",
    description: "Prepare for Arcane Act 6.1 with entry requirements, equipment goals, quest routes, materials, and progression rewards.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/act4-rework": {
    title: "Act 4 Rework Guide",
    description: "Review Arcane's Act 4 changes, PvP systems, rewards, objectives, and progression rules for the reworked faction zone.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/arena": {
    title: "Arena and PvP Guide",
    description: "Learn Arcane arena rules, PvP rankings, rewards, seasons, and the systems used to keep competitive NosTale play fair.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/instant-combat": {
    title: "Instant Combat Guide",
    description: "See Arcane Instant Combat schedules, level brackets, waves, rewards, and participation rules.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/land-of-death": {
    title: "Land of Death Guide",
    description: "Check Arcane Land of Death access, schedules, monsters, experience rates, drops, and server-specific rules.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/community-quests": {
    title: "Community Quests Guide",
    description: "Track Arcane community quest objectives, contribution rules, shared milestones, and rewards available to participating players.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/battle-pass": {
    title: "Battle Pass Guide",
    description: "Review the current Arcane battle pass, mission progression, season rules, free rewards, and premium reward tracks.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/level-boxes": {
    title: "Level Boxes and Rewards Guide",
    description: "See every Arcane level box milestone, its item rewards, quantities, requirements, and character progression value.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/accessories": {
    title: "Accessories Guide",
    description: "Compare Arcane necklaces, rings, bracelets, effects, upgrade paths, and the activities that provide each accessory.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/jewels": {
    title: "Jewels Guide",
    description: "Learn how Arcane jewels work, where each jewel comes from, and how their effects support equipment progression.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/passives": {
    title: "Passive Skills Guide",
    description: "Review Arcane passive skills, bonuses, unlock requirements, upgrade costs, and their role in character progression.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/companions": {
    title: "Partners and Pets Guide",
    description: "Compare Arcane partners, pets, companion bonuses, upgrade paths, and the activities that unlock them.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/seal-mechanics": {
    title: "Raid Seal Mechanics Guide",
    description: "Learn how raid seals are obtained, crafted, consumed, and used to enter Arcane raids.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/akamur-coupons": {
    title: "Akamur Coupons Guide",
    description: "Find Akamur Coupon sources, exchange options, costs, and rewards on the Arcane NosTale server.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/gold-eater": {
    title: "Fortuna's Wheel Guide",
    description: "See how Fortuna's Wheel works on Arcane, including entry costs, reward rules, limits, and available item pools.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/sunrise": {
    title: "Sunrise Event Guide",
    description: "Prepare for Arcane's Sunrise event with entry requirements, phases, sigil rewards, crafting recipes, and chest contents.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/eclipse": {
    title: "Eclipse Event Guide",
    description: "Prepare for Arcane's Eclipse event with entry requirements, phases, sigil rewards, crafting recipes, and chest contents.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/leaderboard": {
    title: "Live NosTale Rankings and Leaderboards",
    description: "View Arcane's live player rankings for reputation, Act 4 PvP, arena, compliments, and fastest raid clears.",
    priority: 0.8,
    changeFrequency: "daily",
  },
  "/news": {
    title: "News, Updates and Patch Notes",
    description: "Read Arcane server news, gameplay updates, event announcements, patch notes, and progression changes.",
    priority: 0.8,
    changeFrequency: "daily",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: "Read how Arcane handles website, account, gameplay, security, support, and payment information.",
    priority: 0.2,
    changeFrequency: "monthly",
  },
  "/terms-of-service": {
    title: "Terms of Service",
    description: "Read the terms governing Arcane accounts, gameplay, digital items, purchases, security, and community conduct.",
    priority: 0.2,
    changeFrequency: "monthly",
  },
} as const satisfies Record<string, SeoPage>;

export type SeoPath = keyof typeof SEO_PAGES;

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
  image = SOCIAL_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [{ url: imageUrl, width: 1920, height: 1080, alt: "Arcane NosTale private server" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function getPageMetadata(path: SeoPath): Metadata {
  return createPageMetadata({ path, ...SEO_PAGES[path] });
}

export function createArticleMetadata({
  title,
  description,
  path,
  image = SOCIAL_IMAGE,
  author,
  tags,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  author: string;
  tags: string[];
  publishedTime?: string;
}): Metadata {
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    ...createPageMetadata({ title, description, path, image }),
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: "article",
      locale: "en_US",
      authors: [author],
      tags,
      publishedTime,
      images: [{ url: imageUrl, alt: title }],
    },
  };
}

export const NO_INDEX_METADATA: Metadata = {
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
  },
};
