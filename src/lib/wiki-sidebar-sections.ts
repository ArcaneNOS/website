import type { WikiSidebarSection } from "@/components/wiki/wiki-sidebar";

export type WikiSidebarActiveItem = "introduction" | "quests" | "passives" | "raidBoxes" | "sealMechanics" | "communityQuests" | "akamurCoupons" | "goldEater" | "act4Rework" | "levelBoxes";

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
        { label: t("sidebar.basicUsage"), icon: "key-round" },
        { label: t("sidebar.configuration"), icon: "cog" },
        { label: t("sidebar.faq"), icon: "circle-help" },
      ],
    },
    {
      title: t("sections.features"),
      items: [
        { label: t("sidebar.overview"), icon: "sparkles" },
        { label: t("sidebar.quests"), icon: "scroll-text", href: "/quests", active: activeItem === "quests" },
        { label: t("sidebar.passives"), icon: "book-open", href: "/passives", active: activeItem === "passives" },
        { label: t("sidebar.raidBoxes"), icon: "box", href: "/raid-boxes", active: activeItem === "raidBoxes" },
        { label: t("sidebar.sealMechanics"), icon: "key-round", href: "/seal-mechanics", active: activeItem === "sealMechanics" },
        { label: t("sidebar.communityQuests"), icon: "scroll-text", href: "/community-quests", active: activeItem === "communityQuests" },
        { label: t("sidebar.akamurCoupons"), icon: "ticket", href: "/akamur-coupons", active: activeItem === "akamurCoupons" },
        { label: t("sidebar.goldEater"), icon: "sparkles", href: "/gold-eater", active: activeItem === "goldEater" },
        { label: t("sidebar.act4Rework"), icon: "shield-check", href: "/act4-rework", active: activeItem === "act4Rework" },
        { label: t("sidebar.levelBoxes"), icon: "package-open", href: "/level-boxes", active: activeItem === "levelBoxes" },
        { label: t("sidebar.modules"), icon: "box" },
        { label: t("sidebar.commands"), icon: "terminal-square" },
        { label: t("sidebar.permissions"), icon: "shield-check" },
        { label: t("sidebar.webDashboard"), icon: "layout-dashboard" },
      ],
    },
    {
      title: t("sections.developers"),
      items: [
        { label: t("sidebar.apiReference"), icon: "code-2" },
        { label: t("sidebar.events"), icon: "gauge" },
        { label: t("sidebar.hooks"), icon: "webhook" },
        { label: t("sidebar.scripting"), icon: "wrench" },
        { label: t("sidebar.database"), icon: "database" },
      ],
    },
  ];
}
