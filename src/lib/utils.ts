import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Shared input class name used across auth and account-settings forms. */
export const inputClassName = "w-full h-[48px] px-4 rounded-xl border-2 border-[#c8d3e8] bg-[#e8edf7] text-[#2e3a6b] text-[14px] font-semibold placeholder:text-[#2e3a6b]/50 focus:outline-none focus:border-[#6bbcf3] transition-colors";
