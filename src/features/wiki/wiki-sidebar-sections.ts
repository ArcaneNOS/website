import type { WikiSidebarSection } from "@/features/wiki/components/wiki-sidebar";

export type WikiSidebarActiveItem = "introduction" | "quests" | "passives" | "arena" | "raidBoxes" | "sealMechanics" | "communityQuests" | "akamurCoupons" | "goldEater" | "accessories" | "jewels" | "act4Rework" | "levelBoxes" | "serverDifferences" | "progression" | "starterPacks" | "goldAndDrops" | "specialists" | "instantCombat" | "landOfDeath" | "battlePass" | "raids" | "shopsCrafting" | "eclipse" | "sunrise" | "act61" | "companions";

type WikiTranslator = (key: string) => string;

export function buildWikiSidebarSections(
  t: WikiTranslator,
  activeItem: WikiSidebarActiveItem,
): WikiSidebarSection[] {
  return [
    {
      title: t("sections.gettingStarted"),
      items: [
        { label: t("sidebar.introduction"), icon: "home", href: "/wiki", active: activeItem === "introduction" },
        { label: t("sidebar.serverDifferences"), icon: "circle-help", href: "/server-differences", active: activeItem === "serverDifferences" },
        { label: t("sidebar.progression"), icon: "gauge", href: "/progression", active: activeItem === "progression" },
        { label: t("sidebar.starterPacks"), icon: "package-open", href: "/starter-packs", active: activeItem === "starterPacks" },
      ],
    },
    {
      title: t("sections.progression"),
      items: [
        { label: t("sidebar.goldAndDrops"), icon: "sparkles", href: "/gold-and-drops", active: activeItem === "goldAndDrops" },
        { label: t("sidebar.specialists"), icon: "book-open", href: "/specialists", active: activeItem === "specialists" },
        { label: t("sidebar.landOfDeath"), icon: "database", href: "/land-of-death", active: activeItem === "landOfDeath" },
        { label: t("sidebar.battlePass"), icon: "ticket", href: "/battle-pass", active: activeItem === "battlePass" },
        { label: t("sidebar.quests"), icon: "scroll-text", href: "/quests", active: activeItem === "quests" },
      ],
    },
    {
      title: t("sections.activities"),
      items: [
        { label: t("sidebar.instantCombat"), icon: "shield-check", href: "/instant-combat", active: activeItem === "instantCombat" },
        { label: t("sidebar.eclipse"), icon: "sparkles", href: "/eclipse", active: activeItem === "eclipse" },
        { label: t("sidebar.sunrise"), icon: "sparkles", href: "/sunrise", active: activeItem === "sunrise" },
        { label: t("sidebar.raids"), icon: "shield-check", href: "/raids", active: activeItem === "raids" },
        { label: t("sidebar.raidBoxes"), icon: "box", href: "/raid-boxes", active: activeItem === "raidBoxes" },
        { label: t("sidebar.sealMechanics"), icon: "key-round", href: "/seal-mechanics", active: activeItem === "sealMechanics" },
        { label: t("sidebar.arena"), icon: "shield-check", href: "/arena", active: activeItem === "arena" },
        { label: t("sidebar.communityQuests"), icon: "scroll-text", href: "/community-quests", active: activeItem === "communityQuests" },
        { label: t("sidebar.act4Rework"), icon: "shield-check", href: "/act4-rework", active: activeItem === "act4Rework" },
      ],
    },
    {
      title: t("sections.systems"),
      items: [
        { label: t("sidebar.shopsCrafting"), icon: "wrench", href: "/shops-and-crafting", active: activeItem === "shopsCrafting" },
        { label: t("sidebar.levelBoxes"), icon: "package-open", href: "/level-boxes", active: activeItem === "levelBoxes" },
        { label: t("sidebar.accessories"), icon: "shield-check", href: "/accessories", active: activeItem === "accessories" },
        { label: t("sidebar.jewels"), icon: "sparkles", href: "/jewels", active: activeItem === "jewels" },
        { label: t("sidebar.passives"), icon: "book-open", href: "/passives", active: activeItem === "passives" },
        { label: t("sidebar.act61"), icon: "scroll-text", href: "/act-6-1", active: activeItem === "act61" },
        { label: t("sidebar.companions"), icon: "users", href: "/companions", active: activeItem === "companions" },
        { label: t("sidebar.akamurCoupons"), icon: "ticket", href: "/akamur-coupons", active: activeItem === "akamurCoupons" },
        { label: t("sidebar.goldEater"), icon: "sparkles", href: "/gold-eater", active: activeItem === "goldEater" },
      ],
    },
  ];
}
