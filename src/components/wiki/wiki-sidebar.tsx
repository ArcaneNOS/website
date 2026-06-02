"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Box,
  ChevronRight,
  CircleHelp,
  Code2,
  Cog,
  Database,
  Gauge,
  Home,
  KeyRound,
  LayoutDashboard,
  PackageOpen,
  Search,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Webhook,
  Wrench,
} from "lucide-react";

export type WikiIconName =
  | "box"
  | "circle-help"
  | "code-2"
  | "cog"
  | "database"
  | "gauge"
  | "home"
  | "key-round"
  | "layout-dashboard"
  | "package-open"
  | "shield-check"
  | "sparkles"
  | "terminal-square"
  | "webhook"
  | "wrench";

export type WikiSidebarItem = {
  label: string;
  icon: WikiIconName;
  active?: boolean;
};

export type WikiSidebarSection = {
  title: string;
  items: WikiSidebarItem[];
};

const icons: Record<WikiIconName, LucideIcon> = {
  box: Box,
  "circle-help": CircleHelp,
  "code-2": Code2,
  cog: Cog,
  database: Database,
  gauge: Gauge,
  home: Home,
  "key-round": KeyRound,
  "layout-dashboard": LayoutDashboard,
  "package-open": PackageOpen,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  "terminal-square": TerminalSquare,
  webhook: Webhook,
  wrench: Wrench,
};

function SidebarLink({ item }: { item: WikiSidebarItem }) {
  const Icon = icons[item.icon];

  return (
    <Link
      href="/wiki"
      aria-current={item.active ? "page" : undefined}
      className={`group flex h-9 max-w-[235px] items-center gap-3 rounded-md px-4 text-[14px] font-semibold transition-colors ${
        item.active
          ? "border-l-2 border-[color:var(--wiki-purple)] bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-text)]"
          : "text-[color:var(--wiki-muted)] hover:bg-[color:var(--wiki-panel)] hover:text-[color:var(--wiki-text)]"
      }`}
    >
      <Icon
        size={15}
        strokeWidth={1.9}
        className={item.active ? "text-[color:var(--wiki-purple)]" : "text-[color:var(--wiki-faint)] group-hover:text-[color:var(--wiki-purple)]"}
      />
      <span>{item.label}</span>
    </Link>
  );
}

export function WikiSidebar({
  sections,
  searchPlaceholder,
  searchShortcut,
  changelogTitle,
  changelogSubtitle,
}: {
  sections: WikiSidebarSection[];
  searchPlaceholder: string;
  searchShortcut: string;
  changelogTitle: string;
  changelogSubtitle: string;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredSections = useMemo(() => {
    if (!normalizedQuery) {
      return sections;
    }

    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          const itemLabel = item.label.toLocaleLowerCase();
          const sectionTitle = section.title.toLocaleLowerCase();

          return itemLabel.includes(normalizedQuery) || sectionTitle.includes(normalizedQuery);
        }),
      }))
      .filter((section) => section.items.length > 0);
  }, [normalizedQuery, sections]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <aside className="min-w-0 lg:border-r lg:border-[color:var(--wiki-border)] lg:pr-6">
      <div className="lg:sticky lg:top-[98px]">
        <label className="mb-7 flex h-[42px] max-w-[235px] items-center gap-3 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 text-[13px] text-[color:var(--wiki-muted)]">
          <Search size={18} strokeWidth={1.8} className="shrink-0 text-[color:var(--wiki-muted)]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-[13px] font-semibold text-[color:var(--wiki-text)] outline-none placeholder:text-[color:var(--wiki-muted)]"
          />
          <kbd className="shrink-0 rounded bg-[color:var(--wiki-panel-strong)] px-2 py-1 text-[11px] font-semibold text-[color:var(--wiki-faint)]">
            {searchShortcut}
          </kbd>
        </label>

        <div className="space-y-8">
          {filteredSections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 px-4 text-[13px] font-extrabold text-[color:var(--wiki-muted)]">
                {section.title}
              </h2>
              <div className="space-y-1">
                {section.items.map((item) => (
                  <SidebarLink key={item.label} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <Link
          href="/wiki"
          className="mt-8 flex h-[61px] max-w-[235px] items-center justify-between rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 transition-colors hover:border-[color:var(--wiki-purple)]"
        >
          <span className="flex items-center gap-3">
            <span className="flex size-[20px] items-center justify-center rounded-[5px] bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-purple)]">
              <PackageOpen size={14} strokeWidth={2} />
            </span>
            <span className="flex flex-col">
              <span className="text-[13px] font-extrabold text-[color:var(--wiki-text)]">{changelogTitle}</span>
              <span className="text-[12px] font-semibold text-[color:var(--wiki-faint)]">{changelogSubtitle}</span>
            </span>
          </span>
          <ChevronRight size={17} strokeWidth={1.9} className="text-[color:var(--wiki-muted)]" />
        </Link>
      </div>
    </aside>
  );
}
