"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpenText, ChevronRight } from "lucide-react";
import { WikiGlobalSearch } from "@/features/wiki/components/wiki-global-search";
import { wikiIcons, type WikiIconName } from "@/features/wiki/components/wiki-icons";

export type { WikiIconName };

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

function SidebarLink({ item }: { item: WikiSidebarItem }) {
  const Icon = wikiIcons[item.icon];

  return (
    <Link
      href={item.href ?? "/wiki"}
      aria-current={item.active ? "page" : undefined}
      className={`group flex min-h-11 w-full items-center gap-3 rounded-[5px] border px-3 text-[13px] font-semibold outline-2 outline-transparent transition-colors focus-visible:outline-[color:var(--wiki-focus)] focus-visible:outline-offset-2 active:bg-[color:var(--wiki-accent-soft)] lg:min-h-9 lg:border-0 lg:px-3 lg:text-[13px] ${
        item.active
          ? "border-[color:var(--wiki-accent)] bg-[color:var(--wiki-accent-soft)] text-[color:var(--wiki-text)] lg:border-l-2"
          : "border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] text-[color:var(--wiki-muted)] hover:border-[color:var(--wiki-accent)] hover:text-[color:var(--wiki-text)] lg:border-transparent lg:bg-transparent lg:hover:bg-[color:var(--wiki-panel)]"
      }`}
    >
      <Icon
        size={15}
        strokeWidth={1.9}
        className={item.active ? "text-[color:var(--wiki-accent)]" : "text-[color:var(--wiki-faint)] group-hover:text-[color:var(--wiki-accent)]"}
      />
      <span className="truncate">{item.label}</span>
      {item.active ? <ChevronRight size={13} className="ml-auto shrink-0 text-[color:var(--wiki-accent)]" aria-hidden="true" /> : null}
    </Link>
  );
}

export function WikiSidebar({
  sections,
  searchPlaceholder,
  searchShortcut,
}: {
  sections: WikiSidebarSection[];
  searchPlaceholder: string;
  searchShortcut: string;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeItem = sections.flatMap((section) => section.items).find((item) => item.active) ?? sections[0]?.items[0];
  const ActiveIcon = activeItem ? wikiIcons[activeItem.icon] : wikiIcons.home;
  const showMobilePanel = mobileMenuOpen;

  return (
    <aside className="min-w-0 lg:sticky lg:top-[92px] lg:max-h-[calc(100dvh-116px)] lg:self-start lg:overflow-y-auto lg:border-r lg:border-[color:var(--wiki-border)] lg:pr-5 lg:[scrollbar-color:var(--wiki-border)_transparent] lg:[scrollbar-width:thin]">
      <div>
        <Link href="/wiki" className="mb-5 hidden min-h-11 items-center gap-3 rounded-[5px] outline-2 outline-transparent focus-visible:outline-[color:var(--wiki-focus)] focus-visible:outline-offset-2 lg:flex">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[5px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel-strong)] text-[color:var(--wiki-accent)]"><BookOpenText size={18} /></span>
          <span className="min-w-0"><strong className="block text-[12px] font-bold uppercase text-[color:var(--wiki-text)]">Arcane Wiki</strong><span className="mt-0.5 block text-[10px] text-[color:var(--wiki-faint)]">Live server field guide</span></span>
        </Link>
        <WikiGlobalSearch placeholder={searchPlaceholder} shortcut={searchShortcut} />

        <button
          type="button"
          aria-expanded={showMobilePanel}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="mb-3 flex h-11 w-full items-center justify-between rounded-[5px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-4 text-left text-[14px] font-semibold text-[color:var(--wiki-text)] outline-2 outline-transparent transition-colors hover:border-[color:var(--wiki-accent)] focus-visible:outline-[color:var(--wiki-focus)] focus-visible:outline-offset-2 active:bg-[color:var(--wiki-accent-soft)] motion-reduce:transition-none lg:hidden"
        >
          <span className="flex min-w-0 items-center gap-3">
            <ActiveIcon size={16} strokeWidth={1.9} className="shrink-0 text-[color:var(--wiki-accent)]" />
            <span className="truncate">{activeItem?.label}</span>
          </span>
          <ChevronRight
            size={17}
            strokeWidth={1.9}
            className={`shrink-0 text-[color:var(--wiki-muted)] transition-transform ${showMobilePanel ? "rotate-90" : ""}`}
          />
        </button>

        {showMobilePanel ? (
          <div className="mb-5 grid gap-5 rounded-[6px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-3 lg:hidden">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-2 px-1 text-[10px] font-bold uppercase text-[color:var(--wiki-faint)]">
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

        <div className="hidden lg:block lg:space-y-6">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-2 px-3 text-[10px] font-bold uppercase text-[color:var(--wiki-faint)]">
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
      </div>
    </aside>
  );
}
