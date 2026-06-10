"use client";

import { useState, useTransition, type ChangeEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

type QuestSearchInputProps = {
  initialValue?: string;
  placeholder: string;
};

export function QuestSearchInput({ initialValue = "", placeholder }: QuestSearchInputProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  const [value, setValue] = useState(initialValue);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const nextValue = event.target.value;
    const nextSearchParams = new URLSearchParams(searchParams.toString());
    const nextQuery = nextValue.trim();

    setValue(nextValue);

    if (nextQuery) {
      nextSearchParams.set("search", nextQuery);
    } else {
      nextSearchParams.delete("search");
    }

    const queryString = nextSearchParams.toString();

    startTransition(() => {
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    });
  }

  return (
    <section className="mt-8 rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] p-3">
      <label htmlFor="quest-search" className="sr-only">
        {placeholder}
      </label>
      <div className="flex min-h-[46px] items-center gap-3 rounded-md border border-[color:var(--wiki-border-soft)] bg-[color:var(--wiki-panel-strong)] px-3">
        <Search size={18} strokeWidth={1.8} className="shrink-0 text-[color:var(--wiki-muted)]" />
        <input
          id="quest-search"
          type="search"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="h-11 min-w-0 flex-1 bg-transparent text-[13px] font-semibold text-[color:var(--wiki-text)] outline-none placeholder:text-[color:var(--wiki-faint)]"
        />
      </div>
    </section>
  );
}
