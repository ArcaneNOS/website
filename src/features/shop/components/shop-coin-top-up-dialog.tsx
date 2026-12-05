"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArcaneButton } from "@/components/ui/arcane-button";
import { getCoinPackageTotal } from "@/features/shop/shop-direct-purchase";
import type { CoinPackage } from "@/features/billing/types";

interface ShopCoinTopUpDialogProps {
  open: boolean;
  packageToBuy: CoinPackage | null;
  missingCoins: number;
  loading: boolean;
  error: string | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  t: (key: string, values?: Record<string, string | number>) => string;
}

const numberFormatter = new Intl.NumberFormat("fr-FR");
const euroFormatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});

function formatCoins(value: number): string {
  return numberFormatter.format(value);
}

function formatEuro(priceCents: number): string {
  return euroFormatter.format(priceCents / 100);
}

export function ShopCoinTopUpDialog({
  open,
  packageToBuy,
  missingCoins,
  loading,
  error,
  onOpenChange,
  onConfirm,
  t,
}: ShopCoinTopUpDialogProps) {
  const packageCoins = packageToBuy ? getCoinPackageTotal(packageToBuy) : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[calc(100%-2rem)] rounded-[12px] border border-[#9cc7ff] bg-white p-0 sm:max-w-[460px]"
        showCloseButton={!loading}
      >
        <div className="px-5 pb-4 pt-6 sm:px-6">
          <DialogTitle className="text-[24px] font-bold leading-tight text-[#06142e]">
            {t("topUpTitle")}
          </DialogTitle>
          <DialogDescription className="mt-3 text-[14px] font-medium leading-[1.45] text-[#2e3a6b]">
            {packageToBuy
              ? t("topUpBody", {
                  missing: formatCoins(missingCoins),
                  coins: formatCoins(packageCoins),
                  price: formatEuro(packageToBuy.priceCents),
                })
              : t("topUpNoPackage")}
          </DialogDescription>
          {error && (
            <p className="mt-3 rounded-[8px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] font-semibold text-red-700">
              {error}
            </p>
          )}
        </div>

        <div className="mx-5 h-px bg-[#e0e7f1] sm:mx-6" />

        <div className="flex flex-col items-center gap-3 px-5 py-5 sm:flex-row sm:justify-center sm:px-6">
          <button
            type="button"
            disabled={loading}
            onClick={() => onOpenChange(false)}
            className="h-[42px] min-w-[132px] cursor-pointer rounded-[8px] border border-[#cad3e1] px-4 text-[13px] font-bold text-[#2e3a6b] transition-colors hover:bg-[#eef3fa] disabled:cursor-default disabled:opacity-70"
          >
            {t("topUpCancel")}
          </button>
          <ArcaneButton
            type="button"
            size="sm"
            variant="primary"
            disabled={!packageToBuy || loading}
            onClick={onConfirm}
          >
            {t("topUpConfirm")}
          </ArcaneButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}
