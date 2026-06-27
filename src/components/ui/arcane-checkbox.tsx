"use client";

import { cn } from "@/lib/utils";

interface ArcaneCheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  id?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  boxClassName?: string;
}

export function ArcaneCheckbox({
  checked,
  onCheckedChange,
  id,
  disabled = false,
  invalid = false,
  className,
  boxClassName,
}: ArcaneCheckboxProps) {
  return (
    <span className={cn("relative shrink-0", className)}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onCheckedChange(event.target.checked)}
        aria-invalid={invalid || undefined}
        className="sr-only peer"
      />
      <span
        aria-hidden="true"
        className={cn(
          "flex h-[18px] w-[18px] items-center justify-center rounded border-2 transition-colors",
          "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#5c94db]",
          invalid
            ? "border-red-300 bg-red-500/20"
            : checked
              ? "border-[#37467f] bg-[#37467f]"
              : "border-[#c8d3e8] bg-white",
          disabled && "opacity-60",
          boxClassName,
        )}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4L3.5 6.5L9 1"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        )}
      </span>
    </span>
  );
}
