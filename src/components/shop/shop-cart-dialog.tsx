"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArcaneButton } from "@/components/ui/arcane-button";
import {
  getDiscountedPrice,
  type ShopItemWithInfo,
} from "@/components/shop/shop-item-grid";
import { imgIconCoins } from "@/lib/assets";
import { formatShopItemName } from "@/lib/shop-display";
import type { Character } from "@/types/api";

const coinAmountFormatter = new Intl.NumberFormat("fr-FR");

export interface ShopCartEntry {
  item: ShopItemWithInfo;
  quantity: number;
  characterId: number | null;
}

interface ShopCartDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entries: ShopCartEntry[];
  characters: Character[];
  loading: boolean;
  error: string | null;
  errorAction?: {
    href: string;
    label: string;
  } | null;
  onQuantityChange: (itemId: number, delta: number) => void;
  onRemove: (itemId: number) => void;
  onValidate: () => void;
  t: (key: string, values?: Record<string, string | number>) => string;
}

function getCharacterName(
  characters: Character[],
  characterId: number | null,
  t: ShopCartDialogProps["t"],
): string {
  if (!characterId) return t("cartNoCharacterSelected");

  const character = characters.find((entry) => entry.id === characterId);
  if (!character) return t("cartUnknownCharacter");

  const accountLabel = character.accountName || `#${character.accountId}`;
  return `${t("cartCharacter", { name: character.name, level: character.level })} - ${accountLabel}`;
}

export function ShopCartDialog({
  open,
  onOpenChange,
  entries,
  characters,
  loading,
  error,
  errorAction,
  onQuantityChange,
  onRemove,
  onValidate,
  t,
}: ShopCartDialogProps) {
  const total = entries.reduce(
    (sum, entry) =>
      sum + getDiscountedPrice(entry.item.price, entry.item.discountPercent) * entry.quantity,
    0,
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[620px] max-h-[calc(100vh-2rem)] overflow-hidden rounded-[12px] border border-[#9cc7ff] bg-white p-0"
        showCloseButton
      >
        <div className="px-6 pb-4 pt-6">
          <DialogTitle className="text-[28px] font-bold leading-tight text-[#06142e]">
            {t("cartTitle")}
          </DialogTitle>
          <p className="mt-1 text-[13px] font-medium text-[#52618b]">
            {t("cartSubtitle")}
          </p>
        </div>

        <div className="mx-6 h-px bg-[#e0e7f1]" />

        {entries.length === 0 ? (
          <div className="px-6 py-10 text-center text-[14px] font-semibold text-[#52618b]">
            {t("cartEmpty")}
          </div>
        ) : (
          <div className="max-h-[360px] space-y-3 overflow-y-auto px-6 py-4 pr-4">
            {entries.map((entry) => {
              const unitPrice = getDiscountedPrice(
                entry.item.price,
                entry.item.discountPercent,
              );
              const lineTotal = unitPrice * entry.quantity;
              const displayName = formatShopItemName(entry.item.name, entry.item.quantity);

              return (
                <div
                  key={entry.item.id}
                  className="grid grid-cols-[52px_minmax(0,1fr)] gap-3 rounded-[10px] border border-[#d7e3f5] bg-[#f7f9fe] p-3 sm:grid-cols-[52px_minmax(0,1fr)_112px_40px]"
                >
                  <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[8px] bg-[#eaf1fb]">
                    <Image
                      src={entry.item.iconUrl}
                      alt=""
                      width={40}
                      height={40}
                      unoptimized
                      className="h-[40px] w-[40px] object-contain"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-bold text-[#06142e]">
                      {displayName}
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-[#52618b]">
                      {getCharacterName(characters, entry.characterId, t)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <Image
                        src={imgIconCoins}
                        alt=""
                        width={18}
                        height={18}
                        unoptimized
                        className="h-[18px] w-[18px]"
                      />
                      <span className="text-[13px] font-bold text-[#5c94db]">
                        {coinAmountFormatter.format(lineTotal)}
                      </span>
                    </div>
                  </div>

                  <div className="col-span-2 grid h-[36px] w-[112px] grid-cols-[36px_40px_36px] items-center overflow-hidden rounded-[6px] bg-gradient-to-b from-[#20b8ff] via-[#1589ee] to-[#2f6fd8] shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_3px_8px_rgba(34,95,170,0.25)] sm:col-span-1 sm:self-center">
                    <button
                      type="button"
                      onClick={() => onQuantityChange(entry.item.id, -1)}
                      className="flex h-full w-[36px] cursor-pointer items-center justify-center text-[18px] font-bold text-white transition-colors hover:bg-[#0f74db]/65 active:bg-[#0b62bf]/75"
                      aria-label={t("cartDecreaseQuantity", {
                        name: displayName,
                      })}
                    >
                      -
                    </button>
                    <span className="flex h-full w-[40px] items-center justify-center border-x border-white/30 text-center text-[14px] font-bold text-white">
                      {entry.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuantityChange(entry.item.id, 1)}
                      className="flex h-full w-[36px] cursor-pointer items-center justify-center text-[18px] font-bold text-white transition-colors hover:bg-[#0f74db]/65 active:bg-[#0b62bf]/75"
                      aria-label={t("cartIncreaseQuantity", {
                        name: displayName,
                      })}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemove(entry.item.id)}
                    className="col-start-2 row-start-1 ml-auto flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[7px] bg-[#e6edf8] text-[#06142e] transition-colors hover:bg-[#d7e3f5] sm:col-start-auto sm:row-start-auto sm:self-center"
                    aria-label={t("cartRemoveItem", { name: displayName })}
                  >
                    <Trash2 className="h-[16px] w-[16px]" />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <div className="mx-6 h-px bg-[#e0e7f1]" />

        <div className="px-6 py-4">
          {error && (
            <div className="mb-3 flex flex-col gap-2 rounded-[8px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] font-semibold text-red-700 sm:flex-row sm:items-center sm:justify-between">
              <p>{error}</p>
              {errorAction && (
                <Link
                  href={errorAction.href}
                  className="inline-flex h-[32px] items-center justify-center rounded-[6px] bg-[#5c94db] px-3 text-[12px] font-bold uppercase tracking-normal text-white transition-colors hover:bg-[#487ec1]"
                >
                  {errorAction.label}
                </Link>
              )}
            </div>
          )}

          <div className="mb-4 flex items-center justify-between">
            <span className="text-[18px] font-bold text-[#0e1838]">
              {t("totalAmount")}
            </span>
            <div className="flex items-center gap-2">
              <Image src={imgIconCoins} alt="" width={26} height={26} unoptimized />
              <span className="text-[28px] font-bold text-[#5c94db]">
                {coinAmountFormatter.format(total)}
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <ArcaneButton
              type="button"
              onClick={onValidate}
              size="login"
              variant="primary"
              disabled={entries.length === 0 || loading}
            >
              {loading ? t("cartValidating") : t("cartValidate")}
            </ArcaneButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
