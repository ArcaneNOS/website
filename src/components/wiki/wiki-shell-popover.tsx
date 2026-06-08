"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";

type ShellGroup = {
  title: string;
  items: string[];
};

const SHELL_POPOVER_SELECTOR = "details[data-shell-popover='level-box-shell']";

export function WikiShellPopover({
  group,
  shellLabel,
  children,
}: {
  group: ShellGroup;
  shellLabel: string;
  children: ReactNode;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      const details = detailsRef.current;

      if (!details?.open || !(event.target instanceof Node)) {
        return;
      }

      if (!details.contains(event.target)) {
        details.open = false;
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick, true);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick, true);
    };
  }, []);

  function closeOtherPopovers() {
    const current = detailsRef.current;

    if (!current?.open) {
      return;
    }

    document.querySelectorAll<HTMLDetailsElement>(SHELL_POPOVER_SELECTOR).forEach((details) => {
      if (details !== current) {
        details.open = false;
      }
    });
  }

  return (
    <details
      ref={detailsRef}
      data-shell-popover="level-box-shell"
      onToggle={closeOtherPopovers}
      className="group/shell relative min-w-0"
    >
      <summary
        aria-label={shellLabel}
        className="block cursor-pointer list-none rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)] px-3 py-2 transition-colors hover:border-[color:var(--wiki-purple)] [&::-webkit-details-marker]:hidden"
      >
        {children}
      </summary>
      <div className="absolute left-0 top-[calc(100%+8px)] z-30 hidden w-[min(320px,calc(100vw-64px))] rounded-md border border-[color:var(--wiki-border)] bg-[#08172e] p-3 shadow-[0_18px_45px_rgba(0,0,0,0.45)] group-open/shell:block">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--wiki-purple)]">{group.title}</p>
        <ul className="mt-3 grid gap-2">
          {group.items.map((item) => (
            <li key={item} className="flex gap-2 text-[12px] font-semibold leading-5 text-[color:var(--wiki-muted)]">
              <Sparkles size={14} strokeWidth={2} className="mt-0.5 shrink-0 text-[color:var(--wiki-purple)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
