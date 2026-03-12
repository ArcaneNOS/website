"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

interface CheckoutButtonProps {
  disabled: boolean;
  loading: boolean;
  onClick: () => void;
}

export function CheckoutButton({ disabled, loading, onClick }: CheckoutButtonProps) {
  const t = useTranslations("buyCoins");

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        "relative w-full max-w-[400px] mx-auto flex items-center justify-center",
        "h-[50px] rounded-xl font-bold text-[16px] transition-all cursor-pointer",
        "bg-gradient-to-r from-[#1a5fb4] via-[#2a7de1] to-[#1a5fb4]",
        "border border-[rgba(107,188,243,0.5)]",
        "shadow-[0_0_20px_rgba(42,125,225,0.3)]",
        "hover:shadow-[0_0_30px_rgba(42,125,225,0.5)] hover:brightness-110",
        disabled && "opacity-50 cursor-not-allowed hover:shadow-none hover:brightness-100",
        loading && "animate-pulse",
      )}
    >
      {loading ? (
        <LoadingSpinner size="sm" color="white" />
      ) : (
        <span className="text-white drop-shadow-md">{t("proceedToPayment")}</span>
      )}
    </button>
  );
}
