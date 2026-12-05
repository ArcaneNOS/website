import type { LucideIcon } from "lucide-react";
import {
  Box,
  BookOpen,
  CircleHelp,
  Code2,
  Cog,
  Database,
  Gauge,
  Home,
  KeyRound,
  LayoutDashboard,
  PackageOpen,
  ShieldCheck,
  Sparkles,
  ScrollText,
  TerminalSquare,
  Ticket,
  Webhook,
  UsersRound,
  Wrench,
} from "lucide-react";

export type WikiIconName =
  | "box"
  | "book-open"
  | "circle-help"
  | "code-2"
  | "cog"
  | "database"
  | "gauge"
  | "home"
  | "key-round"
  | "layout-dashboard"
  | "package-open"
  | "scroll-text"
  | "shield-check"
  | "sparkles"
  | "terminal-square"
  | "ticket"
  | "users"
  | "webhook"
  | "wrench";

export const wikiIcons: Record<WikiIconName, LucideIcon> = {
  box: Box,
  "book-open": BookOpen,
  "circle-help": CircleHelp,
  "code-2": Code2,
  cog: Cog,
  database: Database,
  gauge: Gauge,
  home: Home,
  "key-round": KeyRound,
  "layout-dashboard": LayoutDashboard,
  "package-open": PackageOpen,
  "scroll-text": ScrollText,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  "terminal-square": TerminalSquare,
  ticket: Ticket,
  users: UsersRound,
  webhook: Webhook,
  wrench: Wrench,
};
