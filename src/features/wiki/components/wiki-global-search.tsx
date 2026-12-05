"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Box, Package, Search, Sparkles, ScrollText } from "lucide-react";
import type { WikiSearchResult, WikiSearchResultType } from "@/features/wiki/wiki-search-index";

const resultIcons: Record<WikiSearchResultType, typeof Search> = {
  item: Package,
  quest: ScrollText,
  guide: BookOpen,
  recipe: Sparkles,
  "raid-box": Box,
  event: Sparkles,
};

export function WikiGlobalSearch({ placeholder, shortcut }: { placeholder: string; shortcut: string }) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<WikiSearchResult[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(query.trim().length >= 2);
      }
      if (event.key === "Escape") setOpen(false);
    }
    function handleOutsideClick(event: MouseEvent) {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    }

    window.addEventListener("keydown", handleShortcut);
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      window.removeEventListener("keydown", handleShortcut);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [query]);

  useEffect(() => {
    const normalized = query.trim();
    if (normalized.length < 2) return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setOpen(true);
      try {
        const response = await fetch(`/api/wiki/search?q=${encodeURIComponent(normalized)}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Wiki search failed");
        const payload = await response.json() as { results: WikiSearchResult[] };
        setResults(payload.results);
        setActiveIndex(0);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) setResults([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 180);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || results.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      setOpen(false);
      router.push(results[activeIndex].href);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }

  function handleQueryChange(nextValue: string) {
    setQuery(nextValue);
    if (nextValue.trim().length < 2) {
      setResults([]);
      setLoading(false);
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className="relative mb-4 lg:mb-6">
      <div className="flex h-11 items-center gap-3 rounded-[5px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] px-3 outline-2 outline-transparent transition-colors hover:bg-[color:var(--wiki-panel-strong)] focus-within:border-[color:var(--wiki-accent)] focus-within:outline-[color:var(--wiki-focus)] focus-within:outline-offset-1">
        <Search size={17} className="shrink-0 text-[color:var(--wiki-muted)]" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-autocomplete="list"
          aria-controls="wiki-search-results"
          aria-expanded={open}
          aria-activedescendant={open && results[activeIndex] ? `wiki-result-${activeIndex}` : undefined}
          value={query}
          onChange={(event) => handleQueryChange(event.target.value)}
          onFocus={() => setOpen(query.trim().length >= 2)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[color:var(--wiki-text)] outline-none placeholder:text-[color:var(--wiki-faint)]"
        />
        <kbd className="hidden shrink-0 rounded-[4px] border border-[color:var(--wiki-border-soft)] px-1.5 py-0.5 font-[family-name:var(--font-wiki-mono)] text-[10px] text-[color:var(--wiki-faint)] min-[1500px]:inline-flex">{shortcut}</kbd>
      </div>

      {open ? (
        <div id="wiki-search-results" role="listbox" className="absolute left-0 top-[48px] z-50 w-[min(640px,calc(100vw-32px))] overflow-hidden rounded-[6px] border border-[color:var(--wiki-border)] bg-[color:var(--wiki-surface-strong)] shadow-[0_18px_60px_var(--wiki-shadow)]">
          {loading ? <p className="px-4 py-4 text-[12px] text-[color:var(--wiki-muted)]">Searching...</p> : null}
          {!loading && results.length === 0 ? <p className="px-4 py-4 text-[12px] text-[color:var(--wiki-muted)]">No matching items, quests, or guides.</p> : null}
          {!loading ? results.map((result, index) => {
            const Icon = resultIcons[result.type];
            return (
              <Link
                key={result.id}
                id={`wiki-result-${index}`}
                role="option"
                aria-selected={activeIndex === index}
                href={result.href}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setOpen(false)}
                className={`grid grid-cols-[36px_minmax(0,1fr)] gap-3 border-b border-[color:var(--wiki-border-soft)] px-3 py-3 outline-2 outline-transparent last:border-b-0 focus-visible:outline-[color:var(--wiki-accent)] focus-visible:outline-offset-[-2px] active:bg-[color:var(--wiki-accent-soft)] ${activeIndex === index ? "bg-[color:var(--wiki-accent-soft)]" : "hover:bg-white/[0.03]"}`}
              >
                <span className="flex size-9 items-center justify-center rounded-[4px] border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel)]">
                  {result.iconUrl ? <Image src={result.iconUrl} alt="" width={28} height={28} unoptimized className="size-7 object-contain [image-rendering:pixelated]" /> : <Icon size={17} className="text-[color:var(--wiki-accent)]" />}
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-2"><strong className="break-words text-[13px] font-semibold text-[color:var(--wiki-text)]">{result.title}</strong><span className="text-[10px] font-bold uppercase text-[color:var(--wiki-accent)]">{result.type.replace("-", " ")}</span></span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-[color:var(--wiki-gold)]">{result.source}</span>
                  <span className="mt-1 line-clamp-2 block text-[11px] leading-4 text-[color:var(--wiki-muted)]">{result.description}</span>
                </span>
              </Link>
            );
          }) : null}
        </div>
      ) : null}
    </div>
  );
}
