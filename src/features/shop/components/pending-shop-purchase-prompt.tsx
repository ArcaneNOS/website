"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  readPendingShopDirectPurchase,
  type PendingShopDirectPurchase,
} from "@/features/shop/shop-direct-purchase";

export function PendingShopPurchasePrompt() {
  const t = useTranslations("shop");
  const [pending, setPending] = useState<PendingShopDirectPurchase | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setPending(readPendingShopDirectPurchase());
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  if (!pending) return null;

  return (
    <div className="mt-5 rounded-[8px] border border-[#2f7bd5]/70 bg-[#0b2454]/85 px-4 py-4 text-left">
      <p className="text-[15px] font-bold text-white">
        {t("pendingPurchaseTitle")}
      </p>
      <p className="mt-1 text-[13px] font-semibold leading-[1.45] text-[#a4b4cb]">
        {t("pendingPurchaseBody", { item: pending.itemName })}
      </p>
      <Link
        href="/shop?completePurchase=1"
        className="mt-3 inline-flex h-[36px] items-center justify-center rounded-[7px] bg-[#5c94db] px-4 text-[12px] font-bold uppercase tracking-normal text-white transition-colors hover:bg-[#487ec1]"
      >
        {t("pendingPurchaseComplete")}
      </Link>
    </div>
  );
}
