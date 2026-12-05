"use client";

import { useState, useTransition, type ChangeEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

type WikiLiveSearchInputProps = {
  initialValue?: string;
  paramName?: string;
  placeholder: string;
};

export function WikiLiveSearchInput({
  initialValue = "",
  paramName = "search",
  placeholder,
}: WikiLiveSearchInputProps) {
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
      nextSearchParams.set(paramName, nextQuery);
    } else {
      nextSearchParams.delete(paramName);
    }

    const queryString = nextSearchParams.toString();

    startTransition(() => {
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    });
  }

  return (
    <div className="relative mt-8 min-w-0">
      <Search
        size={18}
        strokeWidth={2}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[color:var(--wiki-muted)]"
      />
      <input
        type="search"
        name={paramName}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-12 w-full rounded-md border border-[color:var(--wiki-border)] bg-[color:var(--wiki-panel)] pl-11 pr-4 text-[13px] font-semibold text-[color:var(--wiki-text)] outline-none transition-colors placeholder:text-[color:var(--wiki-faint)] focus:border-[color:var(--wiki-accent)]"
      />
    </div>
  );
}
