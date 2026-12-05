"use client";

import { useTranslations } from "next-intl";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuthGuard } from "@/features/auth/use-auth-guard";
import { PersonalInfoCard } from "@/features/account/components/personal-info-card";
import { ReferralCodeCard } from "@/features/account/components/referral-code-card";
import { PasswordCard } from "@/features/account/components/password-card";
import { TwoFactorCard } from "@/features/account/components/two-factor-card";
import { imgSignBg } from "@/lib/assets";

export default function AccountSettingsPage() {
  const t = useTranslations("accountSettings");
  const { user } = useAuthGuard();

  if (!user) return <ProtectedRouteFallback />;

  return (
    <div
      className="relative flex-1 flex flex-col bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${imgSignBg})` }}
    >
      <div className="absolute inset-0 bg-[#001030]/60 pointer-events-none" />

      <div className="relative flex-1 flex flex-col items-center px-4 pt-[100px] pb-24">
        <div className="flex flex-col items-center mb-[42px]">
          <h1 className="font-semibold text-[32px] sm:text-[40px] text-white text-center">
            {t("title")}
          </h1>
          <p className="font-semibold text-[14px] sm:text-[16px] text-white text-center mt-2">
            {t("subtitle")}
          </p>
        </div>

        <div className="w-full max-w-[1300px] grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          <div className="flex flex-col gap-4">
            <PersonalInfoCard />
            <ReferralCodeCard />
            <TwoFactorCard />
          </div>
          <PasswordCard />
        </div>
      </div>
    </div>
  );
}
