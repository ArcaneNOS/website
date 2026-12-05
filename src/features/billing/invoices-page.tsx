"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ProtectedRouteFallback } from "@/components/layout/protected-route-fallback";
import { useAuthGuard } from "@/features/auth/use-auth-guard";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useInvoices } from "@/features/billing/use-invoices";
import { imgSignBg } from "@/lib/assets";
import type { Invoice } from "@/features/billing/types";

const coinsFormatter = new Intl.NumberFormat("fr-FR");

function formatAmount(cents: number, currency: string) {
  try {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency,
    }).format(cents / 100);
  } catch {
    return `${(cents / 100).toFixed(2)} ${currency}`;
  }
}

function formatProvider(provider: string) {
  switch (provider.toLowerCase()) {
    case "stripe":
      return "Stripe";
    case "paypal":
      return "PayPal";
    default:
      return provider;
  }
}

function InvoiceRow({ invoice, locale }: { invoice: Invoice; locale: string }) {
  const t = useTranslations("invoices");
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
    new Date(invoice.createdAt),
  );

  return (
    <div className="flex flex-col gap-3 rounded-[10px] border border-[#2f7bd5]/55 bg-[#0b2454]/80 px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="min-w-[180px]">
        <p className="text-[14px] font-bold leading-tight text-white">
          {invoice.invoiceNumber}
        </p>
        <p className="mt-[3px] text-[12px] font-semibold text-[#a4b4cb]">
          {date} · {formatProvider(invoice.provider)}
        </p>
      </div>

      <div className="flex-1">
        {invoice.items.map((item, index) => (
          <p key={index} className="text-[12px] font-semibold leading-[18px] text-[#cdd9ec]">
            {item.quantity > 1 ? `${item.quantity}× ` : ""}
            {item.description}
          </p>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 lg:justify-end">
        <div className="text-left lg:text-right">
          <p className="text-[14px] font-bold leading-tight text-[#9cc7ff]">
            {formatAmount(invoice.totalCents, invoice.currency)}
          </p>
          <p className="mt-[3px] text-[12px] font-semibold text-[#fecc08]">
            {t("coinsAmount", { amount: coinsFormatter.format(invoice.totalCoins) })}
          </p>
        </div>

        <a
          href={`/api/shop/invoices/${invoice.id}/pdf`}
          download
          className="shrink-0 rounded-[8px] border border-[#2f7bd5]/70 bg-[#07183a]/80 px-3 py-2 text-[12px] font-bold text-white transition-opacity hover:opacity-80"
        >
          {t("downloadPdf")}
        </a>
      </div>
    </div>
  );
}

export default function InvoicesPage() {
  const t = useTranslations("invoices");
  const locale = useLocale();
  const { user } = useAuthGuard();
  const [page, setPage] = useState(1);
  const { invoices, totalPages, isLoading, error } = useInvoices(page);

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

        <div className="w-full max-w-[980px]">
          {error ? (
            <p className="text-center text-[14px] text-red-400">{t("loadError")}</p>
          ) : isLoading ? (
            <div className="flex justify-center pt-10">
              <LoadingSpinner />
            </div>
          ) : invoices.length === 0 ? (
            <div className="rounded-[10px] border border-[#2f7bd5]/55 bg-[#0b2454]/80 px-5 py-10 text-center">
              <p className="text-[16px] font-semibold text-white">{t("empty")}</p>
              <p className="mt-2 text-[13px] font-semibold text-[#a4b4cb]">
                {t("emptyHint")}
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3">
                {invoices.map((invoice) => (
                  <InvoiceRow key={invoice.id} invoice={invoice} locale={locale} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                    className="rounded-[8px] border border-[#2f7bd5]/70 bg-[#07183a]/80 px-3 py-2 text-[12px] font-bold text-white transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t("previous")}
                  </button>
                  <span className="text-[13px] font-semibold text-[#a4b4cb]">
                    {t("pageOf", { page, totalPages })}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                    className="rounded-[8px] border border-[#2f7bd5]/70 bg-[#07183a]/80 px-3 py-2 text-[12px] font-bold text-white transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t("next")}
                  </button>
                </div>
              )}

              <p className="mt-6 text-center text-[12px] font-semibold text-[#7fa7db]">
                {t("termsNote")}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
