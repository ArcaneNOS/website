"use client";

import { useTranslations } from "next-intl";
import { CheckmarkIcon } from "@/components/ui/checkmark-icon";

interface TermsSectionProps {
  agreed: boolean;
  onChange: (agreed: boolean) => void;
}

export function TermsSection({ agreed, onChange }: TermsSectionProps) {
  const t = useTranslations("buyCoins");

  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-start gap-3 cursor-pointer group">
        <div className="relative mt-0.5 shrink-0">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => onChange(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-5 h-5 rounded border-2 border-[rgba(107,188,243,0.4)] bg-[#0a1a33] peer-checked:bg-[#6bbcf3] peer-checked:border-[#6bbcf3] transition-all flex items-center justify-center">
            {agreed && <CheckmarkIcon />}
          </div>
        </div>
        <span className="text-[#a4b4cb] text-[13px] leading-relaxed group-hover:text-white transition-colors">
          {t("termsCheckbox")}
        </span>
      </label>

      <div className="flex items-center gap-4 ml-8">
        <a href="#" className="text-[#6bbcf3] text-[13px] font-semibold hover:underline">
          {t("termsOfService")}
        </a>
        <a href="#" className="text-[#6bbcf3] text-[13px] font-semibold hover:underline">
          {t("needSupport")}
        </a>
      </div>
    </div>
  );
}
