"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Character } from "@/features/characters/types";
import {
  imgCharacterSelectorBg,
  imgCharacterInputBg,
  imgCharacterPill,
  imgCharacterArrow,
} from "@/lib/assets";

interface CharacterSelectorProps {
  characters?: Character[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function CharacterSelector({ characters, selectedId, onSelect }: CharacterSelectorProps) {
  const t = useTranslations("wheel");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const safeCharacters = characters ?? [];
  const hasCharacters = safeCharacters.length > 0;
  const selected = safeCharacters.find((c) => c.id === selectedId);
  const heroLevel = selected?.heroLevel ?? 0;
  const selectedAccountLabel = selected?.accountName || (selected ? `#${selected.accountId}` : "");

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative h-[106px] w-full max-w-[447px]">
      <Image src={imgCharacterSelectorBg} alt="" fill unoptimized className="object-fill" />

      <button
        type="button"
        disabled={!hasCharacters}
        onClick={() => setOpen((current) => !current)}
        className="absolute left-1/2 top-1/2 flex w-[calc(100%-2px)] max-w-[444px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center gap-3 px-5 outline-none disabled:cursor-not-allowed disabled:opacity-75"
      >
        <div className="relative h-[41px] min-w-0 flex-1">
          <Image src={imgCharacterInputBg} alt="" fill unoptimized className="object-fill" />
          <div className="absolute inset-y-0 right-0 flex w-[63px] items-center justify-center rounded-[4px] bg-[#3a73bf] px-[19px] py-[11px]">
            <span className="text-[14px] font-semibold leading-normal text-white">
              {selected ? `+${heroLevel}` : safeCharacters.length}
            </span>
          </div>
          <div className="absolute left-[19px] right-[83px] top-1/2 flex -translate-y-1/2 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <Image
                src={imgCharacterPill}
                alt=""
                width={6}
                height={6}
                unoptimized
                className="size-[6px] shrink-0"
              />
              <span className="truncate text-[14px] font-semibold leading-normal text-[#323d68]">
                {selected
                  ? selected.name
                  : hasCharacters
                    ? t("selectCharacter")
                    : t("noCharactersAvailable")}
              </span>
            </div>
            {selected && (
              <span className="shrink-0 truncate text-[14px] font-semibold leading-normal text-[#323d68]">
                {selectedAccountLabel}
              </span>
            )}
          </div>
        </div>
        <Image
          src={imgCharacterArrow}
          alt=""
          width={24}
          height={24}
          unoptimized
          className={`size-6 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && hasCharacters && (
        <div className="absolute left-2 right-2 top-[78px] z-20 overflow-hidden rounded-[8px] border border-[#3a73bf] bg-[#0a1535] shadow-[0_18px_35px_rgba(0,0,0,0.35)]">
          {safeCharacters.map((char) => (
            <button
              key={char.id}
              onClick={() => {
                onSelect(char.id);
                setOpen(false);
              }}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#132653] ${
                char.id === selectedId ? "bg-[#193869]" : ""
              }`}
            >
              <span className="min-w-0">
                <span className="block truncate text-[14px] font-semibold text-white">
                  {char.name}
                </span>
                <span className="mt-0.5 block truncate text-[12px] font-semibold text-[#9cc7ff]">
                  {char.accountName || `#${char.accountId}`}
                </span>
              </span>
              <span className="shrink-0 text-[13px] font-semibold text-[#9cc7ff]">
                {t("level")} {char.level}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
