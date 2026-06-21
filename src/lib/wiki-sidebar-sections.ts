import type { WikiSidebarSection } from "@/components/wiki/wiki-sidebar";

export type WikiSidebarActiveItem = "introduction" | "quests" | "passives" | "arena" | "raidBoxes" | "sealMechanics" | "communityQuests" | "akamurCoupons" | "goldEater" | "accessories" | "jewels" | "act4Rework" | "levelBoxes";

type WikiTranslator = (key: string) => string;

export function buildWikiSidebarSections(
  t: WikiTranslator,
  activeItem: WikiSidebarActiveItem,
): WikiSidebarSection[] {
  return [
    {
      title: t("sections.gettingStarted"),
      items: [
        { label: t("sidebar.introduction"), icon: "home", active: activeItem === "introduction" },
        { label: t("sidebar.installation"), icon: "package-open" },
      ],
    },
    {
      title: t("sections.features"),
      items: [
        { label: t("sidebar.quests"), icon: "scroll-text", href: "/quests", active: activeItem === "quests" },
        { label: t("sidebar.passives"), icon: "book-open", href: "/passives", active: activeItem === "passives" },
        { label: t("sidebar.arena"), icon: "shield-check", href: "/arena", active: activeItem === "arena" },
        { label: t("sidebar.raidBoxes"), icon: "box", href: "/raid-boxes", active: activeItem === "raidBoxes" },
        { label: t("sidebar.sealMechanics"), icon: "key-round", href: "/seal-mechanics", active: activeItem === "sealMechanics" },
        { label: t("sidebar.communityQuests"), icon: "scroll-text", href: "/community-quests", active: activeItem === "communityQuests" },
        { label: t("sidebar.akamurCoupons"), icon: "ticket", href: "/akamur-coupons", active: activeItem === "akamurCoupons" },
        { label: t("sidebar.goldEater"), icon: "sparkles", href: "/gold-eater", active: activeItem === "goldEater" },
        { label: t("sidebar.accessories"), icon: "shield-check", href: "/accessories", active: activeItem === "accessories" },
        { label: t("sidebar.jewels"), icon: "sparkles", href: "/jewels", active: activeItem === "jewels" },
        { label: t("sidebar.act4Rework"), icon: "shield-check", href: "/act4-rework", active: activeItem === "act4Rework" },
        { label: t("sidebar.levelBoxes"), icon: "package-open", href: "/level-boxes", active: activeItem === "levelBoxes" },
      ],
    },
  ];
}
