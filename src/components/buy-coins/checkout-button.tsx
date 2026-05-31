"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { imgBuyCoinsPaymentButton } from "@/lib/assets";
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
        "relative flex h-[44px] w-[226px] items-center justify-center overflow-hidden px-[16px] py-[8px] text-center transition-[filter,opacity]",
        disabled ? "cursor-not-allowed opacity-65" : "cursor-pointer hover:brightness-110",
        loading && "animate-pulse",
      )}
    >
      <Image
        src={imgBuyCoinsPaymentButton}
        alt=""
        fill
        sizes="226px"
        unoptimized
        className="pointer-events-none object-fill"
      />
      {loading ? (
        <LoadingSpinner size="sm" color="white" />
      ) : (
        <span className="relative z-10 text-[16px] font-bold leading-[22px] text-white [text-shadow:0_4px_4px_rgba(50,58,169,0.7)]">
          {t("proceedToPayment")}
        </span>
      )}
    </button>
  );
}
