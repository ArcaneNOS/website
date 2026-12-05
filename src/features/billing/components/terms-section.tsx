"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArcaneCheckbox } from "@/components/ui/arcane-checkbox";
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
        <ArcaneCheckbox
          id="buyCoinsTerms"
          checked={agreed}
          onCheckedChange={onChange}
          invalid={invalid}
        />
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
