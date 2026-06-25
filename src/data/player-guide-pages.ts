import type { WikiPlayerGuideDefinition } from "@/components/wiki/wiki-player-guide";

const LAST_UPDATED = "25 June 2026";

export const SERVER_DIFFERENCES_GUIDE: WikiPlayerGuideDefinition = {
  activeItem: "serverDifferences",
  eyebrow: "Start here",
  title: "Arcane vs official NosTale",
  subtitle:
    "Use this page before following an old official guide. It lists the Arcane rules that most often change how you level, farm, complete Specialist quests, and plan group content.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: "at-a-glance",
      title: "The biggest differences",
      icon: "sparkles",
      stats: [
        { label: "Combat EXP", value: "×5", detail: "Normal monster and combat experience rate." },
        { label: "Job EXP", value: "×7.2", detail: "Faster base job and Specialist progression." },
        { label: "Raw gold chance", value: "51%", detail: "Per eligible monster kill, with doubled gold amounts." },
        { label: "Land of Death", value: "24/7", detail: "Always open, with no Dark Horn phase." },
      ],
      callout: {
        title: "Arcane values override official guides",
        body:
          "When an official guide conflicts with a value on this wiki, use the Arcane value. Systems not listed here may still have custom details on their dedicated pages.",
        tone: "info",
      },
    },
    {
      id: "progression-differences",
      title: "Progression and farming",
      icon: "gauge",
      tables: [
        {
          columns: ["System", "Arcane", "Official-style expectation"],
          rows: [
            ["Combat EXP", "×5", "Standard rate"],
            ["Job EXP", "×7.2", "Standard rate"],
            ["Pet and partner EXP", "×7.2 base with catch-up scaling; a large level gap can raise the gain up to 50× the current value", "Normal companion levelling"],
            ["Level-granting quests", "Add the exact EXP needed for the level jump written in the quest, even when the character is already above that level", "A fixed quest reward without Arcane's catch-up calculation"],
            ["Raw monster gold", "Gold amount ×2 and eligible drop chance increased from 15% to 51%", "Lower gold amount and frequency"],
            ["Aggro limit", "20 monsters per controlled entity: 20 solo, 40 with a pet, 60 with pet and partner", "Lower practical pull size"],
          ],
        },
      ],
      links: [
        { label: "Progression guide", description: "A practical route from a new character to Champion levels.", href: "/progression" },
        { label: "Gold and drops", description: "Exact Krem materials, global drops, shops, and raid gold.", href: "/gold-and-drops" },
      ],
    },
    {
      id: "specialist-differences",
      title: "Specialists",
      icon: "book-open",
      tables: [
        {
          columns: ["Rule", "Arcane behavior", "Why it matters"],
          rows: [
            ["SP3 quest payment", "100,000 gold", "The quest is deliberately cheaper and its required drop rates were increased."],
            ["SP4 quest payment", "100,000 gold", "Official SP4 guides commonly show a 3,000,000 gold payment; do not save that amount for Arcane."],
            ["SP4 hunts", "Required kill counts are reduced", "The quest is shorter than the official version."],
            ["Starter SP cards", "Not limited and tradable", "You can move or trade the starter SP1 and SP2 cards."],
            ["Volcano and Tide Lord", "Mana costs reduced by 40%", "Builds can use their rotations with less potion pressure."],
            ["Buff casting", "Several common buffs cast faster; Airwaves Sweets make speed buffs last 10 minutes and scale to the receiver's level", "Do not rely on older cast-time or scaling assumptions."],
          ],
        },
      ],
      links: [
        { label: "Specialist guide", description: "Quest costs, farming sources, scroll crafting, and current skill changes.", href: "/specialists" },
      ],
    },
    {
      id: "lod-differences",
      title: "Land of Death",
      icon: "shield-check",
      stats: [
        { label: "Opening", value: "24/7", detail: "Enter whenever your group is ready." },
        { label: "Base EXP", value: "×2", detail: "Land of Death-specific multiplier." },
        { label: "SP job EXP", value: "×3", detail: "Land of Death-specific Specialist job multiplier." },
        { label: "Gold stacks", value: "5,000", detail: "Separate from normal-map raw gold drops." },
      ],
      bullets: [
        { title: "No Dark Horn", body: "The horn and its temporary EXP boost were removed, so there is no reason to wait for a horn phase." },
        { title: "Extra drops", body: "Monsters can drop Gillion Stones and Cellons level 1 to 6." },
        { title: "Official difference", body: "Official Land of Death uses scheduled opening windows and a Dark Horn phase; Arcane replaces that structure with continuous access and fixed multipliers." },
      ],
      links: [
        { label: "Land of Death guide", description: "How to use the always-open version efficiently.", href: "/land-of-death" },
      ],
    },
    {
      id: "account-systems",
      title: "Account and reward systems",
      icon: "package-open",
      bullets: [
        { title: "Daily Loyalty", body: "Claims use Paris/CEST reset time, award real item boxes, and can be collected once per account per day on any accessible character." },
        { title: "Battle Pass", body: "Mission points are awarded only after you manually claim a completed mission. Chained level missions appear one at a time." },
        { title: "Starter fairies", body: "The four free starter fairies begin at 30% and can now grow to 50% instead of being capped at 30%." },
        { title: "Guardian Angels", body: "NPC Guardian Angels cost 2,000 gold and are no longer limited." },
      ],
      links: [
        { label: "Starter packs", description: "Free contents, paid packs, limitations, and equipment rules.", href: "/starter-packs" },
        { label: "Battle Pass", description: "Claim flow, timers, and all documented missions.", href: "/battle-pass" },
      ],
    },
    {
      id: "source-status",
      title: "What is treated as live",
      icon: "circle-help",
      callout: {
        title: "Confirmed through 25 June 2026",
        body:
          "This rewrite prioritizes the latest patch notes, then the newest gameplay documents, then files explicitly marked as already implemented. Proposed or unfinished features—such as the future low-player raid solution—are not presented as live mechanics.",
        tone: "success",
      },
    },
  ],
};

export const PROGRESSION_GUIDE: WikiPlayerGuideDefinition = {
  activeItem: "progression",
  eyebrow: "New player route",
  title: "Progression guide",
  subtitle:
    "A simple route for players who want to know what to do next. Questing is still the safest path, but Arcane's EXP, gold, Instant Combat, and Land of Death changes make grinding a real alternative.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: "rates",
      title: "Current progression rates",
      icon: "gauge",
      stats: [
        { label: "Combat EXP", value: "×5" },
        { label: "Job EXP", value: "×7.2" },
        { label: "Pet EXP", value: "×7.2+", detail: "Dynamic catch-up can increase it much further." },
        { label: "Partner EXP", value: "×7.2+", detail: "Dynamic catch-up can increase it much further." },
      ],
      callout: {
        title: "Quest or grind—both are supported",
        body:
          "Follow the main quest when you need unlocks, maps, boxes, and story objectives. Grind when you need levels, job levels, gold, materials, or a companion catch-up session.",
        tone: "success",
      },
    },
    {
      id: "route",
      title: "Recommended route",
      icon: "scroll-text",
      steps: [
        { title: "Claim and sort the free starter pack", body: "Equip your class gear, register your transport items, choose a fairy, and keep the starter SP1 and SP2 cards. The SP cards are tradable and the fairies can grow to 50%." },
        { title: "Use the main quest as your map guide", body: "It unlocks the content you need later. Whole-level rewards now grant the intended level jump as raw EXP even when you complete them while overlevelled." },
        { title: "Start using Instant Combat early", body: "Each level bracket gives gold and useful consumables. From level 50 onward, the final clear also scales gold, reputation, SP points, Family EXP, and dignity from your character level." },
        { title: "At level 55 / job 50, complete SP3", body: "The payment is 100,000 gold, required quest drops were improved, and the Pii drop source was fixed." },
        { title: "At level 65 / job 55, complete SP4", body: "The payment is also 100,000 gold and the hunt requirements are lower than the official quest." },
        { title: "Use Krem for early gold and materials", body: "Krem sale materials are worth 1,000 gold each, with improved rates. The area also supplies potions, Dona, Red Fruits, Orichalcum, Grub, and other progression materials." },
        { title: "Use Land of Death for concentrated levelling", body: "It is open all day, has ×2 base EXP and ×3 SP job EXP, and no longer uses a Dark Horn phase." },
        { title: "Claim Battle Pass missions before moving on", body: "Completed missions do not grant points automatically. Claim chained level missions to reveal the next target and start its seven-day timer." },
      ],
    },
    {
      id: "level-bands",
      title: "What to focus on by level",
      icon: "layout-dashboard",
      tables: [
        {
          columns: ["Level band", "Main focus", "Good supporting activities"],
          rows: [
            ["1–49", "Main quests, starter equipment, class and job levels", "Instant Combat, normal-map grinding, basic daily rewards"],
            ["50–59", "SP3 at level 55 / job 50", "Krem material farming, level 50–59 Instant Combat"],
            ["60–69", "SP4 at level 65 / job 55 and story unlocks", "Land of Death, Krem caves, level 60–69 Instant Combat"],
            ["70–79", "Act 4 progression and stronger equipment", "Level 70–79 Instant Combat, raids, Land of Death"],
            ["80–99", "Act 5 progression, raids, Specialist improvement", "Level 80–99 Instant Combat, Land of Death, Battle Pass"],
            ["Champion levels", "Hero equipment, later acts, raids and long-term builds", "Weekly/monthly Battle Pass objectives, pets and partners, Family content"],
          ],
        },
      ],
    },
    {
      id: "quest-exp",
      title: "How level-granting quests work",
      icon: "circle-help",
      intro: [
        "Some quests are designed to move a character from one exact level to the next. Arcane now calculates the EXP needed for that intended jump and adds the same amount to your current EXP bar.",
      ],
      callout: {
        title: "Example",
        body:
          "A quest designed to move level 56 to level 57 grants that exact EXP amount even when you hand it in at level 78. It does not force your character back to the old target level and the reward is not lost.",
        tone: "info",
      },
    },
    {
      id: "companions",
      title: "Pet and partner catch-up",
      icon: "sparkles",
      bullets: [
        { title: "Small level gap", body: "The companion receives less bonus EXP because it is already close to your level." },
        { title: "Large level gap", body: "The companion receives progressively more EXP, up to 50 times the current value in the largest catch-up cases." },
        { title: "Practical use", body: "Bring underlevelled pets and partners to safe, dense grinding sessions instead of leaving them permanently behind your character." },
      ],
    },
    {
      id: "next-guides",
      title: "Continue from here",
      icon: "book-open",
      links: [
        { label: "Gold and drops", description: "Build a reliable early and mid-game gold route.", href: "/gold-and-drops" },
        { label: "Specialists", description: "Prepare SP3, SP4, scrolls, points, and current balance changes.", href: "/specialists" },
        { label: "Instant Combat", description: "Check your bracket's wave and final-clear rewards.", href: "/instant-combat" },
        { label: "Land of Death", description: "Understand the always-open version before entering.", href: "/land-of-death" },
      ],
    },
  ],
};

export const STARTER_PACKS_GUIDE: WikiPlayerGuideDefinition = {
  activeItem: "starterPacks",
  eyebrow: "Getting started",
  title: "Starter packs",
  subtitle:
    "Everything a new account receives, what remains limited, what can be traded, and what the two optional paid packs add.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: "free-pack",
      title: "Free starter pack",
      icon: "package-open",
      tables: [
        {
          columns: ["Category", "Contents", "Player note"],
          rows: [
            ["Specialists", "SP1 job 21 +5; SP2 job 21 +5", "The cards are no longer limited and are tradable."],
            ["Companions and mount", "Gladiator Bushi, Kliff, Carpet", "One of each."],
            ["Fairies", "Water, Fire, Shadow, and Light Fairy at 30%", "Starter fairies can grow to 50%; they are no longer stuck at 30%."],
            ["Protection", "100 United Guardian Angels", "The starter stack remains part of the free pack."],
            ["Travel", "15 Wings of Return, 15 Amulets of Return, 15 Bells of Sweet Home", "Use these to reduce early travel time."],
            ["Recovery", "100 Huge Recovery Potions", "Useful for questing and the first group activities."],
            ["Resistance", "Black Stone Leather Boots sum 5 and Gloves sum 5, level 50, 30% overall resistance", "Keep them for the level-50 transition."],
            ["Class ammunition", "100 Short Bow Arrows for Archer; 100 Crossbow Bolts for Swordsman", "Only the relevant class receives its ammunition."],
          ],
        },
      ],
      callout: {
        title: "Latest cosmetic additions",
        body:
          "The free pack also includes Sakura, the X Mask, a Beanie Hat for every class except Mage, and a Penguin Hat for Mage.",
        tone: "success",
      },
    },
    {
      id: "starter-equipment",
      title: "Starter equipment rules",
      icon: "shield-check",
      bullets: [
        { title: "Rarity and upgrade", body: "Every starter equipment piece is prepared at rarity 7 and upgrade +7." },
        { title: "Fixed shells", body: "Starter weapons, secondary weapons, and armour use the documented fixed shell package, including combat/job EXP and practical damage, defence, or recovery options." },
        { title: "Equipment purpose", body: "The set is designed to carry a new character through early progression; replace it when quest and level boxes begin offering the next custom tier." },
        { title: "SP limitation", body: "Only the Specialist-card restriction was explicitly removed. Do not assume every other starter item is tradable merely because the SP cards are." },
      ],
    },
    {
      id: "paid-packs",
      title: "Optional paid packs",
      icon: "sparkles",
      tables: [
        {
          columns: ["Pack", "Price", "Contents"],
          rows: [
            ["Basic Starter Pack", "320 coins", "Fire Fairy 50%, Water Fairy 50%, Unicorn Box, and 14 days of Auto-Loot"],
            ["Advanced Starter Pack", "850 coins", "Everything in the Basic pack, plus Aegir Specialist Partner Card and Premium Battle Pass"],
          ],
        },
      ],
      callout: {
        title: "No purchase is required to begin",
        body:
          "The free pack already supplies combat cards, fairies, a partner, a pet, transport, recovery items, resistance gear, and class equipment. Paid packs add convenience and premium progression options.",
        tone: "info",
      },
    },
    {
      id: "first-steps",
      title: "What to do after opening the pack",
      icon: "scroll-text",
      steps: [
        { title: "Equip the class set", body: "Put on the prepared R7+7 equipment and check the fixed shell effects before comparing drops." },
        { title: "Choose the correct fairy", body: "Match the fairy to the element of the Specialist you plan to use. All four starter fairies can be trained to 50%." },
        { title: "Store what you do not need", body: "Keep level-50 resistance gear, extra travel items, and the second Specialist card safe until they become useful." },
        { title: "Begin the main quest", body: "Use the quest route for unlocks while mixing in Instant Combat and grinding whenever you need gold or levels." },
      ],
      links: [
        { label: "Progression guide", description: "The next steps after setting up the starter pack.", href: "/progression" },
        { label: "Level boxes", description: "See the custom equipment rewards that replace the starter tier.", href: "/level-boxes" },
      ],
    },
  ],
};

export const GOLD_AND_DROPS_GUIDE: WikiPlayerGuideDefinition = {
  activeItem: "goldAndDrops",
  eyebrow: "Economy",
  title: "Gold, drops, and early farming",
  subtitle:
    "Arcane makes normal grinding a viable source of gold. This page lists the current raw-gold rules, Krem sale materials, useful global drops, and direct NPC supplies.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: "raw-gold",
      title: "Raw monster gold",
      icon: "sparkles",
      stats: [
        { label: "Gold amount", value: "×2", detail: "Each eligible raw-gold drop is doubled." },
        { label: "Drop chance", value: "51%", detail: "Increased from 15% per eligible kill." },
        { label: "Expected result", value: "≈3.4×", detail: "Expected raw gold per eligible kill versus the previous server values." },
        { label: "Pull limit", value: "20 / entity", detail: "Up to 60 with both pet and partner." },
      ],
      callout: {
        title: "Grinding no longer requires a quest-only route",
        body:
          "Dense maps now provide meaningful raw gold while also levelling your character, Specialist, pet, and partner.",
        tone: "success",
      },
    },
    {
      id: "krem-materials",
      title: "Krem sale materials",
      icon: "database",
      intro: ["The listed materials sell to an NPC for 1,000 gold each."],
      tables: [
        {
          columns: ["Material", "Main source", "Current drop rate", "NPC value"],
          rows: [
            ["Old Dust", "Old Dust monsters, Skeletons, and Golems", "20% (was 7%)", "1,000 gold"],
            ["Spider material", "Spiders and Toxic Spiders", "20% (was 7%)", "1,000 gold"],
            ["Wolf material", "Western Krem", "10% (was 7%)", "1,000 gold"],
            ["Lion Wolf material", "Eastern Krem", "20% (was 7%)", "1,000 gold"],
            ["Wasp material", "Krem areas", "10% (was 7%)", "1,000 gold"],
            ["Related Krem sale materials", "Krem and Mountain routes", "Varies", "1,000 gold"],
          ],
        },
      ],
    },
    {
      id: "map-drops",
      title: "Useful map and global drops",
      icon: "box",
      tables: [
        {
          columns: ["Drop", "Where it comes from", "Important rule"],
          rows: [
            ["Seed of Power", "Every monster on every map, including low-level monsters", "The global drop was fixed and is now active."],
            ["Mana Potions", "Monsters within ±5 levels of your character", "Use level-appropriate maps when farming them."],
            ["Orichalcum and Grub", "Western Krem, Eastern Krem, Peak of Mt. Krem, Mountain Cave 1–6", "Added as normal map drops."],
            ["Red Fruits", "Krem and cave areas", "Added to support early progression and crafting."],
            ["Dona and SP Point Potions", "Krem maps", "Useful while preparing Specialist upgrades."],
            ["SP Point Potions", "Shanera maps", "An additional Specialist-point farming source."],
            ["Large Health / Recovery Potions", "Improved on more maps, including Fernon Temple 1, -1, -2 and Zigzag Trail", "The exact monster source can vary by map."],
          ],
        },
      ],
    },
    {
      id: "npc-supplies",
      title: "NPC supplies and crafting",
      icon: "wrench",
      tables: [
        {
          columns: ["Item or service", "NPC / location", "Current rule"],
          rows: [
            ["Guardian Angel", "Malcolm Mix and equivalent shops", "2,000 gold each; no longer limited"],
            ["Herb and Blue Herb", "Malcolm Mix and Nervous Chief Miner", "100 gold each"],
            ["Divine Potion", "Malcolm Mix", "Bought directly; crafting is no longer required"],
            ["Huge Recovery Potion", "Malcolm Mix", "Bought directly; crafting is no longer required"],
            ["Rare Leaf", "Malcolm Mix", "Craftable"],
            ["Mackerel", "Malcolm Mix", "Craftable"],
            ["Lower and Upper SP Scrolls", "Amelia Glacia in Glacernon", "Craftable with materials dropped by Glacernon monsters"],
          ],
        },
      ],
      links: [
        { label: "Shops and crafting", description: "A compact reference for the custom NPC conveniences.", href: "/shops-and-crafting" },
      ],
    },
    {
      id: "raid-gold",
      title: "Gold dropped in raids",
      icon: "shield-check",
      tables: [
        {
          columns: ["Raid", "Average ground gold", "Previous server average"],
          rows: [
            ["Draco", "400,000 gold", "160,000 gold"],
            ["Glacerus", "400,000 gold", "160,000 gold"],
            ["Kertos", "400,000 gold", "160,000 gold"],
            ["Valakus", "400,000 gold", "160,000 gold"],
            ["Grenigas", "350,000 gold", "200,000 gold"],
          ],
        },
      ],
      links: [
        { label: "Raids", description: "Read the custom mechanics before joining a group.", href: "/raids" },
        { label: "Instant Combat", description: "Compare predictable bracket rewards with open-map farming.", href: "/instant-combat" },
      ],
    },
    {
      id: "farm-route",
      title: "Simple early gold route",
      icon: "scroll-text",
      steps: [
        { title: "Choose a dense level-appropriate map", body: "Stay close enough to monster level to receive Mana Potion drops and make full use of the larger pull limit." },
        { title: "Move into Krem when comfortable", body: "Sell the improved 1,000-gold materials while keeping the progression drops you still need." },
        { title: "Join Instant Combat on your bracket", body: "Wave gold and consumables give a predictable supplement to open-map farming." },
        { title: "Add raids when unlocked", body: "Draco, Glacerus, Kertos, Valakus, and Grenigas have much higher ground-gold averages than before." },
      ],
    },
  ],
};

export const SPECIALISTS_GUIDE: WikiPlayerGuideDefinition = {
  activeItem: "specialists",
  eyebrow: "Specialist cards",
  title: "Specialists",
  subtitle:
    "Current SP3 and SP4 costs, improved quest rules, Specialist-point sources, scroll crafting, and the latest confirmed skill changes.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: "sp3-sp4",
      title: "SP3 and SP4 quests",
      icon: "scroll-text",
      tables: [
        {
          columns: ["Quest", "Normal start threshold", "Arcane payment", "Arcane changes"],
          rows: [
            ["SP3", "Character level 55 and job level 50", "100,000 gold", "Quest-item drop rates increased; the Pii item now drops from Pii rather than Pii Pod; Battle Pass recognition no longer requires the old completed-quest flag"],
            ["SP4", "Character level 65 and job level 55", "100,000 gold", "Required hunt counts reduced; this replaces the much larger official gold payment"],
          ],
        },
      ],
      callout: {
        title: "Do not follow the official SP4 gold requirement",
        body:
          "Arcane requires 100,000 gold for SP4. An official guide that tells you to prepare 3,000,000 gold is not using the Arcane quest values.",
        tone: "warning",
      },
    },
    {
      id: "points-and-scrolls",
      title: "SP points and upgrade scrolls",
      icon: "package-open",
      bullets: [
        { title: "Krem", body: "SP Point Potions can drop on Krem maps alongside Dona and other progression materials." },
        { title: "Shanera", body: "SP Point Potions were also added to Shanera maps." },
        { title: "Instant Combat", body: "For level 50–99 brackets, the final clear grants character level ×400 SP points." },
        { title: "Glacernon crafting", body: "Amelia Glacia can craft Lower and Upper SP Scrolls. Their materials come from Glacernon monsters." },
        { title: "Point drain", body: "Bonus Specialist points are now consumed correctly after basic SP points." },
      ],
    },
    {
      id: "skill-changes",
      title: "Confirmed skill changes",
      icon: "sparkles",
      tables: [
        {
          columns: ["Skill", "Cast time", "Cooldown", "Buff duration / other"],
          rows: [
            ["Rapid Recovery", "1.0s → 0.6s", "180s", "180s → 300s"],
            ["Wind Walker", "1.0s → 0.6s", "50s → 180s", "420s → 300s"],
            ["Hawk Eye", "1.0s → 0.6s", "50s → 180s", "300s"],
            ["Iron Skin", "0.5s", "Unchanged in the latest note", "No additional duration change listed"],
            ["Fire Blessing", "1.2s → 0.8s", "—", "—"],
            ["Water Blessing", "1.2s → 0.8s", "—", "—"],
            ["Holy Weapon", "0.8s → 0.5s", "—", "—"],
            ["Blessing", "0.8s → 0.5s", "—", "—"],
            ["Mana Shield", "1.0s → 0.5s", "—", "—"],
          ],
        },
      ],
      bullets: [
        { title: "Holy skills", body: "The update also reduced cast times across Holy's buff kit; use the in-game tooltip for any skill not listed with an exact value above." },
        { title: "Volcano and Tide Lord", body: "Required mana was reduced by 40%." },
        { title: "Airwaves Sweets", body: "Speed buffs last 10 minutes and scale to the receiving player's level rather than the caster's level." },
      ],
    },
    {
      id: "starter-cards",
      title: "Starter Specialist cards",
      icon: "box",
      bullets: [
        { title: "SP1 and SP2", body: "The free starter pack supplies both cards at job 21 and upgrade +5." },
        { title: "Trading", body: "Starter Specialist cards are no longer limited and cards in your inventory should be tradable." },
        { title: "Fairies", body: "The starter elemental fairies can grow from their initial 30% to 50%, making them suitable for early Specialist progression." },
      ],
      links: [
        { label: "Starter packs", description: "See every free and optional pack item.", href: "/starter-packs" },
        { label: "Progression guide", description: "Place SP3 and SP4 in the wider levelling route.", href: "/progression" },
      ],
    },
  ],
};

export const INSTANT_COMBAT_GUIDE: WikiPlayerGuideDefinition = {
  activeItem: "instantCombat",
  eyebrow: "Timed activity",
  title: "Instant Combat rewards",
  subtitle:
    "Wave-by-wave rewards for every documented level bracket, plus the scaling final-clear bonus used from level 50 onward.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: "how-it-works",
      title: "How to read the tables",
      icon: "circle-help",
      bullets: [
        { title: "Level bracket", body: "Rewards are chosen from your Instant Combat bracket. Check your character level before relying on a table." },
        { title: "Wave rewards", body: "Gold and listed consumables are awarded for the corresponding cleared wave." },
        { title: "Final-clear bonus", body: "The documented level 50–99 brackets receive an additional reward calculated from character level after the final clear." },
        { title: "70–79 balance fix", body: "Skeletons in the level 70–79 Instant Combat now have 40,000 HP instead of 80,000 HP." },
      ],
    },
    {
      id: "level-1-49",
      title: "Level 1–49",
      icon: "gauge",
      tables: [
        {
          columns: ["Wave", "Gold", "Other rewards"],
          rows: [
            ["1", "1,250", "Small Recovery Potions; Attack Level Amulet"],
            ["2", "1,875", "Small Recovery Potions; Defence Level Amulet"],
            ["3", "2,500", "Medium Recovery Potions; Attack Potion; Defence Potion"],
            ["4", "3,125", "Medium Recovery Potions; Energy Potion"],
          ],
          note: "The current patch notes specify the reward types for this bracket but do not state item quantities.",
        },
      ],
    },
    {
      id: "level-50-59",
      title: "Level 50–59",
      icon: "gauge",
      tables: [
        {
          columns: ["Wave", "Gold", "Other rewards"],
          rows: [
            ["1", "2,500", "Large Recovery Potion ×5; Amulet of Attack and Defence Levels ×1"],
            ["2", "3,750", "Large Recovery Potion ×5; Energy Potion ×3"],
            ["3", "5,000", "Large Recovery Potion ×5; Attack Potion ×3"],
            ["4", "6,250", "Large Recovery Potion ×5; Defence Potion ×3"],
          ],
        },
      ],
    },
    {
      id: "level-60-69",
      title: "Level 60–69",
      icon: "gauge",
      tables: [
        {
          columns: ["Wave", "Gold", "Other rewards"],
          rows: [
            ["1", "5,000", "Large Recovery Potion ×10; Amulet of Attack and Defence Levels ×1"],
            ["2", "7,500", "Large Recovery Potion ×10; Energy Potion ×5"],
            ["3", "10,000", "Large Recovery Potion ×10; Attack Potion ×5; Full Moon Crystal ×3"],
            ["4", "12,500", "Large Recovery Potion ×10; Defence Potion ×5; Full Moon Crystal ×7"],
          ],
        },
      ],
    },
    {
      id: "level-70-79",
      title: "Level 70–79",
      icon: "gauge",
      tables: [
        {
          columns: ["Wave", "Gold", "Other rewards"],
          rows: [
            ["1", "10,000", "Large Recovery Potion ×15; Amulet of Attack and Defence Levels ×2"],
            ["2", "15,000", "Large Recovery Potion ×15; Energy Potion ×10"],
            ["3", "20,000", "Large Recovery Potion ×15; Attack Potions; Full Moon Crystal ×6"],
            ["4", "25,000", "Large Recovery Potion ×15; Defence Potion ×10; Full Moon Crystal ×10; Angel's Feather ×20"],
          ],
          note: "The source scan for wave 3 has a damaged Attack Potion quantity, so the item is listed without an unsupported number.",
        },
      ],
    },
    {
      id: "level-80-99",
      title: "Level 80–99",
      icon: "gauge",
      tables: [
        {
          columns: ["Wave", "Gold", "Other rewards"],
          rows: [
            ["1", "20,000", "Huge Recovery Potion ×10; Amulet of Attack and Defence Levels ×3"],
            ["2", "30,000", "Huge Recovery Potion ×10; Energy Potion ×13; Full Moon Crystal ×5; Angel's Feather ×10"],
            ["3", "40,000", "Huge Recovery Potion ×10; Attack Potion ×13; Full Moon Crystal ×10; Angel's Feather ×20"],
            ["4", "50,000", "Huge Recovery Potion ×10; Defence Potion ×13; Full Moon Crystal ×15; Angel's Feather ×30"],
          ],
        },
      ],
    },
    {
      id: "final-clear",
      title: "Final-clear bonus for level 50–99",
      icon: "sparkles",
      stats: [
        { label: "Gold", value: "Level ×1,500" },
        { label: "Reputation", value: "Level ×100" },
        { label: "SP points", value: "Level ×400" },
        { label: "Family EXP", value: "200", detail: "Plus 40 dignity." },
      ],
      callout: {
        title: "Example at level 80",
        body:
          "A final clear gives 120,000 bonus gold, 8,000 reputation, 32,000 SP points, 200 Family EXP, and 40 dignity in addition to the wave rewards.",
        tone: "info",
      },
      links: [
        { label: "Progression guide", description: "See where Instant Combat fits into each level band.", href: "/progression" },
        { label: "Gold and drops", description: "Compare Instant Combat with open-map and raid farming.", href: "/gold-and-drops" },
      ],
    },
  ],
};

export const LAND_OF_DEATH_GUIDE: WikiPlayerGuideDefinition = {
  activeItem: "landOfDeath",
  eyebrow: "Levelling activity",
  title: "Land of Death",
  subtitle:
    "Arcane's Land of Death is always available and no longer revolves around the Dark Horn. Use the fixed multipliers and extra drops to plan character, Specialist, pet, and partner sessions.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: "arcane-rules",
      title: "Arcane rules",
      icon: "shield-check",
      stats: [
        { label: "Availability", value: "24/7", detail: "No scheduled opening window." },
        { label: "Base EXP", value: "×2", detail: "Land of Death-specific multiplier." },
        { label: "SP job EXP", value: "×3", detail: "Land of Death-specific Specialist job multiplier." },
        { label: "Gold drop", value: "5,000", detail: "Dropped in separate stacks." },
      ],
      callout: {
        title: "There is no Dark Horn",
        body:
          "The Dark Horn and its temporary EXP boost were removed. Start farming as soon as your group is ready instead of waiting for a horn timer.",
        tone: "warning",
      },
    },
    {
      id: "official-comparison",
      title: "Difference from official Land of Death",
      icon: "circle-help",
      tables: [
        {
          columns: ["Rule", "Arcane", "Official behavior"],
          rows: [
            ["Opening", "Open all day", "Scheduled two-hour access windows"],
            ["Dark Horn", "Removed", "Appears after the activity has been open for one hour"],
            ["EXP planning", "Fixed ×2 base and ×3 SP job multipliers", "Groups commonly plan around opening and horn phases"],
            ["Gold", "Dedicated 5,000-gold stacks", "No Arcane-specific separate gold rule"],
            ["Extra materials", "Gillion Stones and Cellons level 1–6", "Not the Arcane custom drop package"],
          ],
        },
      ],
    },
    {
      id: "drops",
      title: "Drops",
      icon: "box",
      bullets: [
        { title: "Gold", body: "Land of Death monsters drop stacks of 5,000 gold through a system separate from normal-map raw gold." },
        { title: "Gillion Stones", body: "Added to the Land of Death drop pool." },
        { title: "Cellons", body: "Cellons level 1 through 6 can drop." },
        { title: "Normal-map rates", body: "Do not assume the normal 51% raw-gold chance is the rule behind the dedicated Land of Death gold stacks." },
      ],
    },
    {
      id: "session-plan",
      title: "A practical session",
      icon: "scroll-text",
      steps: [
        { title: "Prepare recovery and protection", body: "Bring enough recovery items and Guardian Angels for the pull size your group intends to use." },
        { title: "Equip the Specialist you want to train", body: "The dedicated ×3 SP job multiplier makes Land of Death a strong place to raise Specialist job levels." },
        { title: "Bring underlevelled companions", body: "Pet and partner EXP uses dynamic catch-up scaling, so a large gap can produce much higher gains." },
        { title: "Farm continuously", body: "There is no horn phase to wait for. Evaluate the session by kill speed, survivability, and loot rather than a temporary event window." },
      ],
      links: [
        { label: "Progression guide", description: "Decide when to mix Land of Death into quest progression.", href: "/progression" },
        { label: "Specialists", description: "Prepare SP points, cards, and current balance changes.", href: "/specialists" },
      ],
    },
  ],
};

export const BATTLE_PASS_GUIDE: WikiPlayerGuideDefinition = {
  activeItem: "battlePass",
  eyebrow: "Account progression",
  title: "Battle Pass",
  subtitle:
    "How mission claiming, chained level goals, retroactive checks, timers, and the documented daily, weekly, and monthly objectives work.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: "claim-rules",
      title: "Claim rules and timers",
      icon: "key-round",
      bullets: [
        { title: "Manual claim", body: "Completing a mission does not award points automatically. Open the Battle Pass and claim the mission." },
        { title: "Chained level goals", body: "The sequence is level 60 → 70 → 80 → 90 → Champion level 10. Claiming one reward reveals the next mission." },
        { title: "Seven-day timer", body: "Each chained level mission receives its own seven-day timer when it becomes active, not when the Battle Pass first opens." },
        { title: "Login recheck", body: "Current character level, Champion level, and exact completed quest objectives are checked again when the Battle Pass loads." },
        { title: "No generic backfill", body: "Old generic counters such as past daily or weekly activity are not filled from quest history, preventing incorrect progress." },
        { title: "SP3 recognition", body: "The SP3 mission no longer depends on the old completed-quest flag." },
      ],
      callout: {
        title: "Always claim before expecting the next mission",
        body:
          "A completed level-60 mission can sit ready without showing level 70. Claim level 60 first; the next target then appears and begins its own timer.",
        tone: "warning",
      },
    },
    {
      id: "daily",
      title: "Daily missions",
      icon: "scroll-text",
      intro: ["Three random daily missions are assigned. The current documented objective pool is shown below."],
      tables: [
        {
          columns: ["Objective", "Points"],
          rows: [
            ["Stay online for 1 hour", "5"],
            ["Kill 500 monsters within ±10 levels of your character", "5"],
            ["Commend another player once", "5"],
            ["Complete 5 raids", "5"],
            ["Complete Arena of Talents 3 times", "5"],
            ["Spend 100,000 gold at NPCs", "5"],
            ["Complete any daily quest", "5"],
          ],
          note: "The design summary says the random pool contains six missions while the same document lists seven objectives. This wiki lists every documented objective without inventing which entry is excluded.",
        },
      ],
    },
    {
      id: "week-1",
      title: "Weekly missions — week 1",
      icon: "gauge",
      tables: [
        {
          columns: ["Objective", "Points"],
          rows: [
            ["Reach level 60, then 70, 80, 90, and Champion level 10", "10 for each chained step"],
            ["Complete Arena of Talents 30 times", "20"],
            ["Complete Eri Windspear", "30"],
            ["Complete Rect Lat's Choice", "30"],
            ["Complete 10 raids", "20"],
            ["Spend 1,000,000 gold at NPCs", "20"],
            ["Obtain / make SP3", "30"],
            ["Commend another player 10 times", "5"],
          ],
        },
      ],
    },
    {
      id: "week-2",
      title: "Weekly missions — week 2",
      icon: "gauge",
      tables: [
        {
          columns: ["Objective", "Points"],
          rows: [
            ["Reach Champion level 30", "10"],
            ["Upgrade heroic equipment 5 times", "10"],
            ["Complete Arena of Talents 10 times", "20"],
            ["Complete 20 raids", "20"],
            ["Obtain / make SP4", "30"],
            ["Complete The Burning Sword", "30"],
            ["Catch 200 fish as an Angler", "30"],
          ],
        },
      ],
    },
    {
      id: "week-3",
      title: "Weekly missions — week 3",
      icon: "gauge",
      tables: [
        {
          columns: ["Objective", "Points"],
          rows: [
            ["Train any pet to Champion level 30", "10"],
            ["Complete 10 raids", "20"],
            ["Complete Zenas raid once", "10"],
            ["Complete Erenia raid once", "10"],
            ["Upgrade any Specialist card 10 times", "20"],
            ["Complete Angels vs. Demons 27", "30"],
            ["Complete 15 daily quests", "5"],
          ],
        },
      ],
    },
    {
      id: "week-4",
      title: "Weekly missions — week 4",
      icon: "gauge",
      tables: [
        {
          columns: ["Objective", "Points"],
          rows: [
            ["Train any pet to Champion level 60", "20"],
            ["Cook 30 meals", "10"],
            ["Complete 10 raids", "20"],
            ["Spin the NosVille / Fortuna wheel 10 times", "10"],
            ["Kill 10 players in Act 4", "10"],
            ["Spend 1,000,000 gold at NPCs", "20"],
            ["Complete Rainbow Battle 10 times", "10"],
          ],
        },
      ],
    },
    {
      id: "monthly",
      title: "Monthly missions",
      icon: "sparkles",
      tables: [
        {
          columns: ["Objective", "Points"],
          rows: [
            ["Complete Instant Combat 30 times", "80"],
            ["Complete 50 lifestyle quests across Cooking, Trainer, and Angler", "100"],
            ["Talk to 2 hidden objects somewhere in the game", "200"],
          ],
        },
      ],
      links: [
        { label: "Instant Combat", description: "Check bracket rewards while progressing the monthly objective.", href: "/instant-combat" },
        { label: "Starter packs", description: "The Advanced pack includes Premium Battle Pass.", href: "/starter-packs" },
      ],
    },
  ],
};

export const RAIDS_GUIDE: WikiPlayerGuideDefinition = {
  activeItem: "raids",
  eyebrow: "Group content",
  title: "Raid changes",
  subtitle:
    "The high-impact mechanics that differ from older official raid guides, including Act 4 scaling, shortened routes, boss changes, quest substitutions, and improved gold drops.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: "act4-rules",
      title: "Act 4 raid rules",
      icon: "shield-check",
      tables: [
        {
          columns: ["Rule", "Arcane behavior", "Player impact"],
          rows: [
            ["Boss scaling", "Boss HP and damage scale from the average level of players inside", "Mixed-level groups should expect the raid to adapt rather than remain at one fixed value."],
            ["Negative-effect immunity", "Reduced from 100% to 70%", "Debuffs have a chance to matter instead of being fully blocked."],
            ["Monster spawns", "Spawn rate increased by 100% outside boss rooms", "Expect denser waves and prepare area damage and recovery."],
            ["Add spawning", "Several boss encounters use a 30-second cooldown for spawned monsters", "Adds are more predictable than unrestricted spawning."],
            ["Extra hazards", "Selected raids use Act 4 spikes or Nezarun-style meteors targeted around players", "Spread properly and keep movement space clear."],
            ["Fairy Powder", "Every Act 4 monster has a 5% chance to drop it", "It is a limited crafting material used in the Act 4 crafting system."],
          ],
        },
      ],
      callout: {
        title: "Average level matters",
        body:
          "Bringing a much higher-level character changes the scaling reference for the whole raid. Build the group around a sensible level range rather than assuming a carry has no effect on the encounter.",
        tone: "info",
      },
    },
    {
      id: "notable-raids",
      title: "Notable individual raid changes",
      icon: "book-open",
      tables: [
        {
          columns: ["Raid", "Main Arcane changes"],
          rows: [
            ["Laurena", "All elemental resistances raised to 100; HP raised from 6,086,082 to 15,215,205; 90% chance to reduce incoming attack damage by 60%; percentage-damage effects removed from the raid."],
            ["Chicken King", "Mounts are blocked; the route is reduced to four maps plus the boss room."],
            ["Ginseng", "The Ginseng Pot is removed from the boss room."],
            ["Giant Black Spider", "Four large spiders are removed from the square room with four buttons."],
            ["Massive Slade", "Slade's Howling skill is removed from the boss skill set."],
            ["Lord Draco", "Other classes receive 3% increased critical-hit chance in the raid."],
            ["Glacerus", "Glacerus Fields spawn around players within a five-cell range."],
            ["Ibrahim", "The defence buff that appeared after the boss was first hit is removed; the route and monster count are reduced."],
            ["Grenigas", "Shortened to one map plus the boss room, with minibosses used to unlock progress."],
            ["Fernon", "HP increased from 5,356,820 to 21,427,280; percentage damage from monsters is removed."],
            ["Carno", "The jump skill receives an approximate 30-second cooldown."],
            ["Revenant Paimon", "Shortened to one map plus the boss room, with minibosses used to unlock the portal."],
            ["Valehir and Alzanor", "Additional miniboss objectives are used to unlock the portal."],
            ["Pollutus", "Multi-mechanic overlap is blocked."],
            ["Asgobas", "More miniboss unlocks; pillars receive clearer targeting marks and fixed positions; mechanics are separated to avoid double overlaps; failed pillars heal/reset the boss instead of instantly wiping the team."],
          ],
        },
      ],
      bullets: [
        { title: "Little boss items", body: "Many raids also add a matching Little Boss item. These items feed Arcane's passive crafting system; check the Passives page for their use." },
      ],
      links: [
        { label: "Passives", description: "See how Little Boss items become permanent passive upgrades.", href: "/passives" },
      ],
    },
    {
      id: "act5-quests",
      title: "Act 5 raid quest substitutions",
      icon: "scroll-text",
      tables: [
        {
          columns: ["Old requirement", "Current Arcane requirement"],
          rows: [
            ["Complete Kertos raid", "Kill Kertos' Shadow"],
            ["Complete Grenigas raid", "Kill Grenigas' Shadow"],
            ["Complete Valakus raid", "Kill Valakus' Shadow"],
          ],
        },
      ],
      callout: {
        title: "The quest objective is not the raid itself",
        body:
          "Follow the current quest text and kill the named shadow. Older guides that tell you to assemble a full raid for these exact quest steps are outdated for Arcane.",
        tone: "warning",
      },
    },
    {
      id: "raid-gold",
      title: "Improved raid gold",
      icon: "sparkles",
      tables: [
        {
          columns: ["Raid", "Average ground gold"],
          rows: [
            ["Draco", "400,000"],
            ["Glacerus", "400,000"],
            ["Kertos", "400,000"],
            ["Valakus", "400,000"],
            ["Grenigas", "350,000"],
          ],
        },
      ],
    },
    {
      id: "related-systems",
      title: "Before opening a raid",
      icon: "key-round",
      links: [
        { label: "Raid boxes", description: "Check the custom contents before choosing which raid to repeat.", href: "/raid-boxes" },
        { label: "Seal mechanics", description: "See how seals are obtained and which rules changed.", href: "/seal-mechanics" },
        { label: "Gold and drops", description: "Compare raid gold with other farming routes.", href: "/gold-and-drops" },
        { label: "Act 4 crafting", description: "Spend faction souls and other Act 4 materials.", href: "/act4-rework" },
      ],
      callout: {
        title: "Future low-player raid support is not live yet",
        body:
          "A system for raids that are difficult to form at certain levels—especially Act 6—has been announced as work in progress. It is intentionally excluded from the live instructions above.",
        tone: "info",
      },
    },
  ],
};

export const SHOPS_AND_CRAFTING_GUIDE: WikiPlayerGuideDefinition = {
  activeItem: "shopsCrafting",
  eyebrow: "Convenience systems",
  title: "Shops, crafting, and travel",
  subtitle:
    "A compact reference for the custom NPC supplies, useful recipes, quest-item shortcuts, equipment conversion, and travel improvements confirmed on Arcane.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: "malcolm",
      title: "Malcolm Mix",
      icon: "wrench",
      tables: [
        {
          columns: ["Item", "Current access", "Notes"],
          rows: [
            ["Guardian Angel", "Buy for 2,000 gold", "NPC Guardian Angels are no longer limited."],
            ["Herb", "Buy for 100 gold", "Also sold by Nervous Chief Miner."],
            ["Blue Herb", "Buy for 100 gold", "Also sold by Nervous Chief Miner."],
            ["Divine Potion", "Buy directly", "The old crafting requirement was removed."],
            ["Huge Recovery Potion", "Buy directly", "The old crafting requirement was removed."],
            ["Rare Leaf", "Craft", "Added as a Malcolm recipe."],
            ["Mackerel", "Craft", "Added as a Malcolm recipe."],
          ],
        },
      ],
      callout: {
        title: "Use the latest shop rule",
        body:
          "An earlier update added Huge Recovery Potion crafting, but the newer update replaces that step with direct purchasing for both Huge Recovery and Divine Potions.",
        tone: "info",
      },
    },
    {
      id: "specialist-crafting",
      title: "Specialist upgrade crafting",
      icon: "scroll-text",
      bullets: [
        { title: "NPC", body: "Amelia Glacia in Glacernon crafts Lower and Upper SP Scrolls." },
        { title: "Materials", body: "Required crafting materials are obtained by killing monsters in Glacernon." },
        { title: "SP Point Potions", body: "Farm them on Krem and Shanera maps while collecting the other materials you need." },
      ],
      links: [
        { label: "Specialists", description: "Quest costs, skill changes, points, and scrolls in one guide.", href: "/specialists" },
      ],
    },
    {
      id: "quest-items",
      title: "Quest-item shortcuts and fixes",
      icon: "book-open",
      tables: [
        {
          columns: ["Quest item / objective", "Arcane rule"],
          rows: [
            ["Bitoren Tundra Reconnaissance Report", "Craft it from a Bundle of Reports."],
            ["Divine Potion quest", "The potion is delivered by the preceding quest, so the later objective no longer requires crafting it."],
            ["Glacerus quest bead", "The bead is now granted correctly."],
            ["Act 4 quests", "Quest logic now works for both Angel and Demon factions."],
            ["Level 61 sniffer item", "The drop counts immediately; relogging is no longer required."],
            ["SP3 Pii item", "Drops from Pii rather than Pii Pod."],
          ],
        },
      ],
    },
    {
      id: "travel",
      title: "Travel improvements",
      icon: "layout-dashboard",
      bullets: [
        { title: "Volcano Gate", body: "A Warp Tower stands next to the Priestess to reduce Act 5 travel time." },
        { title: "Starter travel items", body: "The free pack supplies Wings of Return, Amulets of Return, and Bells of Sweet Home for early progression." },
        { title: "Act 4 access", body: "Both faction quest paths are supported, so the same guide can be followed from Angel or Demon side unless a step explicitly names a faction location." },
      ],
    },
    {
      id: "partner-equipment",
      title: "Partner equipment conversion",
      icon: "cog",
      callout: {
        title: "Shells are erased automatically",
        body:
          "Equipment can be converted into partner equipment even when it has a shell. The shell is removed during conversion, so move or preserve any valuable shell before committing the item.",
        tone: "warning",
      },
    },
    {
      id: "related-guides",
      title: "Related crafting pages",
      icon: "package-open",
      links: [
        { label: "Act 4 crafting", description: "Faction-soul recipes, NPC position, and exact outputs.", href: "/act4-rework" },
        { label: "Passives", description: "Craft permanent strengths from Little Boss items.", href: "/passives" },
        { label: "Akamur Coupons", description: "Check the custom coupon shop and rewards.", href: "/akamur-coupons" },
        { label: "Gold and drops", description: "Find the materials and gold sources that feed these systems.", href: "/gold-and-drops" },
      ],
    },
  ],
};
