"use client";

import { useEffect, useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { PackageGrid } from "@/components/buy-coins/package-grid";
import { TermsSection } from "@/components/buy-coins/terms-section";
import { CheckoutButton } from "@/components/buy-coins/checkout-button";
import type { CoinPackage } from "@/types/api";
import * as shopService from "@/services/shop.service";
import { imgRectangle } from "@/lib/assets";

export default function BuyCoinsPage() {
  const t = useTranslations("buyCoins");
  const { user } = useAuthGuard();

  const [packages, setPackages] = useState<CoinPackage[]>([]);
  const [selectedPackageId, setSelectedPackageId] = useState<number | null>(
    null,
  );
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load packages
  useEffect(() => {
    shopService
      .getPackages()
      .then((data) => {
        setPackages(data.packages);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load packages");
        setLoading(false);
      });
  }, []);

  const handleCheckout = useCallback(async () => {
    if (!selectedPackageId) {
      setError(t("selectPackage"));
      return;
    }
    if (!termsAgreed) {
      setError(t("agreeToTerms"));
      return;
    }

    setError(null);
    setCheckoutLoading(true);

    try {
      const result = await shopService.checkout(selectedPackageId);
      if (!result.success) {
        setError(result.error || t("checkoutError"));
        setCheckoutLoading(false);
        return;
      }
      if (result.url) {
        window.location.href = result.url;
      }
    } catch {
      setError(t("checkoutError"));
      setCheckoutLoading(false);
    }
  }, [selectedPackageId, termsAgreed, t]);

  if (!user) return null;

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center pt-[100px]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div
      className="flex-1 pt-[80px] sm:pt-[100px] pb-12 px-4 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${imgRectangle})` }}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Title */}
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-white font-bold text-[28px] sm:text-[36px] lg:text-[42px]">
            {t("title")}
          </h1>
          <p className="text-[#a4b4cb] text-[14px] sm:text-[16px] mt-2">
            {t("subtitle")}
          </p>
        </div>

        {/* Package Grid */}
        <PackageGrid
          packages={packages}
          selectedId={selectedPackageId}
          onSelect={setSelectedPackageId}
          columns={packages.length > 4 ? 5 : 4}
        />

        {/* Error display */}
        {error && (
          <div className="mt-6 mx-auto w-fit text-red-400 text-[14px] bg-red-500/10 border border-red-500/30 px-4 py-2 rounded-lg">
            {error}
          </div>
        )}

        {/* Terms & Checkout */}
        <div className="mt-10 flex flex-col items-center gap-8">
          <TermsSection agreed={termsAgreed} onChange={setTermsAgreed} />

          <CheckoutButton
            disabled={!selectedPackageId || !termsAgreed}
            loading={checkoutLoading}
            onClick={handleCheckout}
          />
        </div>
      </div>
    </div>
  );
}
