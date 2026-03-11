"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useAuth } from "@/components/providers/auth-provider";
import {
  imgSignBg,
  imgAdminSection,
  imgAdminBgWhite,
  imgAdminBtnDark,
  imgAdminBtnLight,
} from "@/lib/assets";

export default function DashboardPage() {
  const t = useTranslations("dashboard");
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
            {t("welcomeBack", { name: user.accountName })}
          </h1>
          <p className="font-semibold text-[14px] sm:text-[16px] text-white text-center mt-2">
            {t("subtitle")}
          </p>
        </div>

        {/* Card */}
        <div className="relative w-full max-w-[639px] h-[215px]">
          {/* Card border/frame */}
          <Image
            src={imgAdminSection}
            alt=""
            fill
            unoptimized
            className="object-fill"
          />

          {/* Inner white background */}
          <div className="absolute inset-[2.33%_0.78%]">
            <Image
              src={imgAdminBgWhite}
              alt=""
              fill
              unoptimized
              className="object-fill"
            />
          </div>

          {/* Buttons */}
          <div className="absolute inset-[23.26%_8.45%_23.72%_8.14%] flex flex-col gap-[30px]">
            {/* Primary button (dark) */}
            <button
              className="relative w-full h-[42px] cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => router.push("/")}
            >
              <Image
                src={imgAdminBtnDark}
                alt=""
                fill
                unoptimized
                className="object-fill"
              />
              <span className="absolute inset-0 flex items-center justify-center font-semibold text-[14px] text-white">
                {t("keepLoggedIn")}
              </span>
            </button>

            {/* Secondary button (light) */}
            <button
              className="relative w-full h-[42px] cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => router.push("/")}
            >
              <Image
                src={imgAdminBtnLight}
                alt=""
                fill
                unoptimized
                className="object-fill"
              />
              <span className="absolute inset-0 flex items-center justify-center font-semibold text-[14px] text-[#2e3a6b]">
                {t("keepLoggedIn")}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
