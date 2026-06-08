"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Box,
  BookOpen,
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
  ScrollText,
  TerminalSquare,
  Ticket,
  Webhook,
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
  | "webhook"
  | "wrench";

export type WikiSidebarItem = {
  label: string;
  icon: WikiIconName;
  href?: string;
  active?: boolean;
};

export type WikiSidebarSection = {
  title: string;
  items: WikiSidebarItem[];
};

const icons: Record<WikiIconName, LucideIcon> = {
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
  webhook: Webhook,
  wrench: Wrench,
};

function SidebarLink({ item }: { item: WikiSidebarItem }) {
  const Icon = icons[item.icon];

  return (
    <Link
      href={item.href ?? "/wiki"}
      aria-current={item.active ? "page" : undefined}
      className={`group flex h-10 w-full items-center gap-3 rounded-md border px-3 text-[13px] font-semibold transition-colors lg:h-9 lg:max-w-[235px] lg:border-0 lg:px-4 lg:text-[14px] ${
        item.active
          ? "border-[color:var(--wiki-purple)] bg-[color:var(--wiki-purple-soft)] text-[color:var(--wiki-text)] lg:border-l-2"
          : "border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] text-[color:var(--wiki-muted)] hover:border-[color:var(--wiki-purple)] hover:text-[color:var(--wiki-text)] lg:border-transparent lg:bg-transparent lg:hover:bg-[color:var(--wiki-panel)]"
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const activeItem = sections.flatMap((section) => section.items).find((item) => item.active) ?? sections[0]?.items[0];
  const ActiveIcon = activeItem ? icons[activeItem.icon] : Home;
  const showMobilePanel = mobileMenuOpen || normalizedQuery.length > 0;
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
        <label className="mb-4 flex h-[42px] w-full max-w-none items-center gap-3 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 text-[13px] text-[color:var(--wiki-muted)] lg:mb-7 lg:max-w-[235px]">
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

        <button
          type="button"
          aria-expanded={showMobilePanel}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="mb-3 flex h-11 w-full items-center justify-between rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 text-left text-[14px] font-extrabold text-[color:var(--wiki-text)] transition-colors hover:border-[color:var(--wiki-purple)] lg:hidden"
        >
          <span className="flex min-w-0 items-center gap-3">
            <ActiveIcon size={16} strokeWidth={1.9} className="shrink-0 text-[color:var(--wiki-purple)]" />
            <span className="truncate">{activeItem?.label}</span>
          </span>
          <ChevronRight
            size={17}
            strokeWidth={1.9}
            className={`shrink-0 text-[color:var(--wiki-muted)] transition-transform ${showMobilePanel ? "rotate-90" : ""}`}
          />
        </button>

        {showMobilePanel ? (
          <div className="mb-5 grid gap-4 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] p-3 lg:hidden">
            {filteredSections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-2 px-1 text-[12px] font-extrabold uppercase text-[color:var(--wiki-muted)]">
                  {section.title}
                </h2>
                <div className="grid gap-1">
                  {section.items.map((item) => (
                    <SidebarLink key={item.label} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : null}

        <div className="hidden lg:block lg:space-y-8">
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
          className="mt-8 hidden h-[61px] max-w-[235px] items-center justify-between rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 transition-colors hover:border-[color:var(--wiki-purple)] lg:flex"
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
