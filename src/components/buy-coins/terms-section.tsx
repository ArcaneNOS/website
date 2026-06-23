"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { imgBuyCoinsLinkIcon } from "@/lib/assets";
import { SUPPORT_URL } from "@/lib/social-links";

interface TermsSectionProps {
  agreed: boolean;
  onChange: (agreed: boolean) => void;
  invalid?: boolean;
  errorMessage?: string;
  className?: string;
}

export function TermsSection({
  agreed,
  onChange,
  invalid = false,
  errorMessage,
  className,
}: TermsSectionProps) {
  const t = useTranslations("buyCoins");

  return (
    <div className={cn("flex w-full max-w-[705px] flex-col items-start justify-center gap-[12px] text-left", className)}>
      <label
        htmlFor="buyCoinsTerms"
        className={cn(
          "group flex w-full cursor-pointer items-start gap-[8px] rounded-[7px] transition-colors",
          invalid && "bg-red-500/10 p-2 ring-1 ring-red-400/45",
        )}
      >
        <span className="relative shrink-0">
          <input
            id="buyCoinsTerms"
            type="checkbox"
            checked={agreed}
            onChange={(e) => onChange(e.target.checked)}
            aria-invalid={invalid || undefined}
            className="sr-only peer"
          />
          <span
            aria-hidden="true"
            className={`flex h-[18px] w-[18px] items-center justify-center rounded border-2 transition-colors ${
              invalid
                ? "border-red-300 bg-red-500/20"
                : agreed
                  ? "border-[#37467f] bg-[#37467f]"
                  : "border-[#c8d3e8] bg-white"
            }`}
          >
            {agreed && (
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
        <span
          className={cn(
            "min-w-0 text-[12px] font-semibold leading-[16px] transition-colors group-hover:text-[#dcecff] sm:text-[14px] sm:leading-[19px]",
            invalid ? "text-red-100" : "text-white",
          )}
        >
          {t("termsCheckbox")}
        </span>
      </label>

      {errorMessage && (
        <p className="pl-[27px] text-[12px] font-semibold leading-[16px] text-red-200">
          {errorMessage}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-[12px] gap-y-2 pl-[27px]">
        <Link
          href="/terms-of-service"
          onClick={(event) => event.stopPropagation()}
          className="inline-flex items-center gap-[3px] text-[12px] font-semibold leading-[16px] text-[#9cc7ff] hover:underline"
        >
          {t("termsOfService")}
          <Image src={imgBuyCoinsLinkIcon} alt="" width={8} height={8} unoptimized className="h-[8px] w-[8px]" />
        </Link>
        <a href={SUPPORT_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-[3px] text-[12px] font-semibold leading-[16px] text-[#9cc7ff] hover:underline">
          {t("needSupport").replace("?", "")}
          <Image src={imgBuyCoinsLinkIcon} alt="" width={8} height={8} unoptimized className="h-[8px] w-[8px]" />
        </a>
      </div>
    </div>
  );
}
