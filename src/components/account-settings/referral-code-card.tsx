"use client";

import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { SettingsCard } from "./settings-card";
import { useAuth } from "@/components/providers/auth-provider";

export function ReferralCodeCard() {
  const t = useTranslations("accountSettings");
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const referralCode = user?.referralCode?.trim() || "";
  const canCopy = Boolean(referralCode);

  async function copyReferralCode() {
    if (!canCopy) {
      return;
    }

    await navigator.clipboard.writeText(referralCode);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <SettingsCard title={t("referralCode")}>
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#c8d3e8] bg-white/45 px-4 py-3">
        <div className="min-w-0">
          <p className="text-[13px] text-[#2e3a6b]/60 font-medium">{t("referralCode")}</p>
          <p className="truncate text-[18px] font-bold tracking-[0.08em] text-[#06142e]">
            {referralCode || t("notSet")}
          </p>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#c8d3e8] bg-[#e7edf8] text-[#26376d] transition-colors hover:bg-[#dbe6f7] disabled:cursor-not-allowed disabled:opacity-50"
          onClick={copyReferralCode}
          disabled={!canCopy}
          title={t("copyReferralCode")}
          aria-label={t("copyReferralCode")}
        >
          {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
        </button>
      </div>

      <div className="mt-3 min-h-5 text-[13px] font-semibold text-[#37467f]">
        {copied ? t("copied") : ""}
      </div>
    </SettingsCard>
  );
}
