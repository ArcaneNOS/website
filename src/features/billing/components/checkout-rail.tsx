import { useTranslations } from "next-intl";
import { Minus, Plus, Trash2 } from "lucide-react";
import { TermsSection } from "./terms-section";
import { CheckoutButton } from "./checkout-button";
import type { CheckoutProvider, CoinPackage } from "../types";

const compactNumberFormatter = new Intl.NumberFormat("fr-FR");

export interface CartEntry {
  pkg: CoinPackage;
  quantity: number;
}

interface CheckoutRailProps {
  entries: CartEntry[];
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
  termsAgreed: boolean;
  onTermsChange: (agreed: boolean) => void;
  termsError: boolean;
  error: string | null;
  checkoutLoading: boolean;
  pendingProvider: CheckoutProvider | null;
  onCheckout: () => void;
}

function formatEuroPrice(priceCents: number) {
  const euros = priceCents / 100;
  return `${new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: Number.isInteger(euros) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(euros)}€`;
}

function formatNumber(value: number) {
  return compactNumberFormatter.format(value);
}

export function CheckoutRail({
  entries,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  termsAgreed,
  onTermsChange,
  termsError,
  error,
  checkoutLoading,
  pendingProvider,
  onCheckout,
}: CheckoutRailProps) {
  const t = useTranslations("buyCoins");
  const hasEntries = entries.length > 0;

  const totals = entries.reduce(
    (acc, entry) => {
      acc.quantity += entry.quantity;
      acc.coins += entry.pkg.coins * entry.quantity;
      acc.priceCents += entry.pkg.priceCents * entry.quantity;
      return acc;
    },
    { quantity: 0, coins: 0, priceCents: 0 },
  );

  return (
    <aside className="w-full rounded-[10px] border border-[#2f7bd5]/70 bg-[#07183a]/88 px-4 py-4 shadow-[0_18px_40px_rgba(0,0,0,0.28)] backdrop-blur-sm xl:sticky xl:top-[108px]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[16px] font-semibold leading-tight text-white">
            {t("cartTitle")}
          </h2>
          <p className="mt-[3px] text-[12px] font-semibold text-[#a4b4cb]">
            {hasEntries ? t("cartItemCount", { count: totals.quantity }) : t("cartEmpty")}
          </p>
        </div>

        {hasEntries && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex h-[34px] w-fit cursor-pointer items-center justify-center gap-2 rounded-[7px] border border-[#2f7bd5]/55 bg-[#0b2454]/80 px-3 text-[12px] font-bold text-[#9cc7ff] transition-colors hover:bg-[#12336b] active:bg-[#17427f]"
          >
            <Trash2 className="h-[14px] w-[14px]" />
            {t("cartClear")}
          </button>
        )}
      </div>

      {hasEntries && (
        <div className="mt-4 divide-y divide-[#2f7bd5]/30 border-y border-[#2f7bd5]/35">
          {entries.map(({ pkg, quantity }) => {
            const lineCoins = pkg.coins * quantity;
            const linePriceCents = pkg.priceCents * quantity;

            return (
              <div key={pkg.id} className="grid gap-3 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center xl:grid-cols-1">
                <div className="min-w-0">
                  <p className="text-[13px] font-bold leading-tight text-white">
                    {t("cartLine", {
                      quantity,
                      amount: formatNumber(pkg.coins),
                    })}
                  </p>
                  <p className="mt-1 text-[12px] font-semibold text-[#a4b4cb]">
                    {formatNumber(lineCoins)} {t("cartCoinsLabel").toLowerCase()} · {formatEuroPrice(linePriceCents)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 sm:justify-end xl:justify-between">
                  <div className="grid h-[34px] grid-cols-[34px_42px_34px] overflow-hidden rounded-[7px] border border-[#6bbcf3]/70 bg-[#06183a]/90 text-white">
                    <button
                      type="button"
                      aria-label={t("decreaseQuantity")}
                      onClick={() => onDecrement(pkg.id)}
                      className="flex h-full w-[34px] cursor-pointer items-center justify-center text-[#9cc7ff] transition-colors hover:bg-[#12336b]"
                    >
                      <Minus className="h-[15px] w-[15px]" />
                    </button>
                    <span className="flex h-full w-[42px] items-center justify-center border-x border-[#6bbcf3]/35 text-[13px] font-bold">
                      x{quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={t("increaseQuantity")}
                      onClick={() => onIncrement(pkg.id)}
                      className="flex h-full w-[34px] cursor-pointer items-center justify-center text-[#9cc7ff] transition-colors hover:bg-[#12336b]"
                    >
                      <Plus className="h-[15px] w-[15px]" />
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label={t("cartRemovePackage", {
                      amount: formatNumber(pkg.coins),
                    })}
                    onClick={() => onRemove(pkg.id)}
                    className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[7px] border border-[#2f7bd5]/55 bg-[#0b2454]/80 text-[#9cc7ff] transition-colors hover:bg-[#12336b] active:bg-[#17427f]"
                  >
                    <Trash2 className="h-[15px] w-[15px]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-4 border-t border-[#2f7bd5]/35 pt-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase text-[#7fa7db]">
              {t("cartCoinsLabel")}
            </p>
            <p className="mt-[3px] text-[16px] font-bold leading-tight text-white">
              {formatNumber(totals.coins)}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase text-[#7fa7db]">
              {t("cartPriceLabel")}
            </p>
            <p className="mt-[3px] text-[16px] font-bold leading-tight text-[#9cc7ff]">
              {formatEuroPrice(totals.priceCents)}
            </p>
          </div>
        </div>
      </div>

      {error && !termsError && (
        <div className="mt-4 rounded-[7px] border border-red-500/35 bg-red-500/10 px-3 py-2 text-[13px] font-semibold leading-snug text-red-200">
          {error}
        </div>
      )}

      <div className="mt-5">
        <TermsSection
          agreed={termsAgreed}
          onChange={onTermsChange}
          invalid={termsError}
          errorMessage={termsError ? (error ?? undefined) : undefined}
          className="max-w-none"
        />
      </div>

      <div className="mt-5 flex justify-center">
        <CheckoutButton
          disabled={checkoutLoading}
          loading={checkoutLoading && pendingProvider === "stripe"}
          label={t("payWithStripe")}
          onClick={onCheckout}
        />
      </div>
    </aside>
  );
}
