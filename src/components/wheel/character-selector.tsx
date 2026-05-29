"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import type { Character } from "@/types/api";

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

  const selected = safeCharacters.find((c) => c.id === selectedId);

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
    <div ref={ref} className="relative w-full">
      {/* Trigger */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#0a1e3d]/80 border border-[#1a3a6a] hover:border-[#2a5a9a] transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className={`w-2.5 h-2.5 rounded-full ${selected ? "bg-[#4ade80]" : "bg-gray-500"}`} />
          <span className="text-white font-semibold text-[14px]">
            {selected ? selected.name : t("selectCharacter")}
          </span>
          {selected && (
            <span className="text-[#a4b4cb] text-[13px]">
              {t("level")} {selected.level}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {safeCharacters.length > 0 && (
            <span className="bg-[#1a3a6a] text-[#6bbcf3] text-[12px] font-bold px-2 py-0.5 rounded-md">
              {safeCharacters.length}
            </span>
          )}
          <ChevronDown
            size={16}
            className={`text-[#a4b4cb] transition-transform ${open ? "rotate-180" : ""}`}
          />
        </div>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 z-20 rounded-xl bg-[#0a1e3d] border border-[#1a3a6a] overflow-hidden shadow-lg">
          {safeCharacters.map((char) => (
            <button
              key={char.id}
              onClick={() => {
                onSelect(char.id);
                setOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-[#1a2d5a] transition-colors cursor-pointer ${
                char.id === selectedId ? "bg-[#1a2d5a]" : ""
              }`}
            >
              <div className={`w-2.5 h-2.5 rounded-full ${char.id === selectedId ? "bg-[#4ade80]" : "bg-gray-500"}`} />
              <span className="text-white font-semibold text-[14px]">{char.name}</span>
              <span className="text-[#a4b4cb] text-[13px]">
                {t("level")} {char.level}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
