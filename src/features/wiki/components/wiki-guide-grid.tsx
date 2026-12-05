import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { wikiIcons } from "@/features/wiki/components/wiki-icons";
import type { WikiSidebarItem } from "@/features/wiki/components/wiki-sidebar";

export function WikiGuideGrid({ items }: { items: WikiSidebarItem[] }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {items.map((item) => {
        const Icon = wikiIcons[item.icon];

        return (
          <Link
            key={item.label}
            href={item.href ?? "/wiki"}
            className="group flex min-h-[64px] min-w-0 items-center gap-3 rounded-[5px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-3 py-3 outline-2 outline-transparent transition-colors hover:border-[color:var(--wiki-accent)] hover:bg-[color:var(--wiki-panel-strong)] focus-visible:outline-[color:var(--wiki-focus)] focus-visible:outline-offset-2 active:bg-[color:var(--wiki-accent-soft)]"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-[color:var(--wiki-accent-soft)] text-[color:var(--wiki-accent)]">
              <Icon size={17} strokeWidth={1.9} />
            </span>
            <span className="min-w-0 flex-1 truncate whitespace-nowrap text-[13px] font-semibold leading-5 text-[color:var(--wiki-text)]">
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
