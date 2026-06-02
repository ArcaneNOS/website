"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { imgBuyCoinsLinkIcon } from "@/lib/assets";
import { SUPPORT_URL } from "@/lib/social-links";

interface TermsSectionProps {
  agreed: boolean;
  onChange: (agreed: boolean) => void;
}

export function TermsSection({ agreed, onChange }: TermsSectionProps) {
  const t = useTranslations("buyCoins");

  return (
    <div className="flex w-full max-w-[705px] flex-col items-start justify-center gap-[12px] text-left">
      <label htmlFor="buyCoinsTerms" className="group flex w-full cursor-pointer items-center gap-[8px]">
        <span className="relative shrink-0">
          <input
            id="buyCoinsTerms"
            type="checkbox"
            checked={agreed}
            onChange={(e) => onChange(e.target.checked)}
            className="sr-only peer"
          />
          <span
            aria-hidden="true"
            className={`flex h-[18px] w-[18px] items-center justify-center rounded border-2 transition-colors ${
              agreed ? "border-[#37467f] bg-[#37467f]" : "border-[#c8d3e8] bg-white"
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
        <span className="text-[12px] font-semibold leading-[16px] text-white transition-colors group-hover:text-[#dcecff] sm:text-[14px] sm:leading-[19px] md:whitespace-nowrap">
          {t("termsCheckbox")}
        </span>
      </label>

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
