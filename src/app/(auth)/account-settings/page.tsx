"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useAuth } from "@/components/providers/auth-provider";
import { PersonalInfoCard } from "@/components/account-settings/personal-info-card";
import { PasswordCard } from "@/components/account-settings/password-card";
import { imgSignBg } from "@/lib/assets";

export default function AccountSettingsPage() {
  const t = useTranslations("accountSettings");
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div
      className="relative flex-1 flex flex-col bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${imgSignBg})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#001030]/60 pointer-events-none" />

      {/* Content */}
      <div className="relative flex-1 flex flex-col items-center px-4 pt-[100px] pb-24">
        {/* Title */}
        <div className="flex flex-col items-center mb-[42px]">
          <h1 className="font-semibold text-[32px] sm:text-[40px] text-white text-center">
            {t("title")}
          </h1>
          <p className="font-semibold text-[14px] sm:text-[16px] text-white text-center mt-2">
            {t("subtitle")}
          </p>
        </div>

        {/* Cards grid */}
        <div className="w-full max-w-[1300px] grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          <PersonalInfoCard />
          <PasswordCard />
        </div>
      </div>
    </div>
  );
}
