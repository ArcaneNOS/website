import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { wikiIcons } from "@/components/wiki/wiki-icons";
import type { WikiSidebarItem } from "@/components/wiki/wiki-sidebar";

export function WikiGuideGrid({ items }: { items: WikiSidebarItem[] }) {
  return (
    <div className="grid border-y border-[color:var(--wiki-border)] sm:grid-cols-2">
      {items.map((item) => {
        const Icon = wikiIcons[item.icon];

        return (
          <Link
            key={item.label}
            href={item.href ?? "/wiki"}
            className="group flex min-h-[62px] items-center gap-3 border-b border-[color:var(--wiki-border-soft)] px-2 py-3 transition-colors odd:sm:border-r hover:bg-white/[0.025]"
          >
            <span className="flex size-8 shrink-0 items-center justify-center text-[color:var(--wiki-accent)]">
              <Icon size={17} strokeWidth={1.9} />
            </span>
            <span className="min-w-0 flex-1 text-[13px] font-semibold leading-5 text-[color:var(--wiki-text)]">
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
