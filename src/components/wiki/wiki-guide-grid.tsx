import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { wikiIcons } from "@/components/wiki/wiki-icons";
import type { WikiSidebarItem } from "@/components/wiki/wiki-sidebar";

export function WikiGuideGrid({ items }: { items: WikiSidebarItem[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const Icon = wikiIcons[item.icon];

        return (
          <Link
            key={item.label}
            href={item.href ?? "/wiki"}
            className="group flex min-h-[64px] items-center gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-4 py-3 transition-colors hover:border-[color:var(--wiki-accent)]"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[color:var(--wiki-accent-soft)] text-[color:var(--wiki-accent)]">
              <Icon size={17} strokeWidth={1.9} />
            </span>
            <span className="min-w-0 flex-1 text-[14px] font-semibold leading-5 text-[color:var(--wiki-text)]">
              {item.label}
            </span>
            <ChevronRight
              size={16}
              strokeWidth={1.9}
              className="shrink-0 text-[color:var(--wiki-faint)] transition-colors group-hover:text-[color:var(--wiki-accent)]"
            />
          </Link>
        );
      })}
    </div>
  );
}
