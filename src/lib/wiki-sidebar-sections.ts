import type { WikiSidebarSection } from "@/components/wiki/wiki-sidebar";

export type WikiSidebarActiveItem = "introduction" | "quests";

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
