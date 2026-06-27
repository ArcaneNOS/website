"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { ArcaneCheckbox } from "@/components/ui/arcane-checkbox";
import { ArcaneButton } from "@/components/ui/arcane-button";
import { CharacterSelectionWarningDialog } from "@/components/character-selection-warning-dialog";
import { ShopPriceBadge } from "@/components/shop/shop-price-badge";
import {
  formatShopItemName,
  getShopItemDescriptionLines,
} from "@/lib/shop-display";
import {
  isStarterPackVnum,
  STARTER_PACK_FAIRIES,
  STARTER_PACK_FAIRY_SELECTION_COUNT,
} from "@/lib/starter-pack-fairies";
import type { Character } from "@/types/api";
import {
  getDiscountedPrice,
  type ShopItemWithInfo,
} from "@/components/shop/shop-item-grid";

function formatCharacterLabel(character: Character): string {
  const accountLabel = character.accountName || `#${character.accountId}`;
  return `${character.name} (${accountLabel}, Lv.${character.level})`;
}

interface ShopItemDialogProps {
  item: ShopItemWithInfo | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  characters: Character[];
  onAddToCart: (
    item: ShopItemWithInfo,
    quantity: number,
    characterId: number | null,
    selectedFairies?: number[],
  ) => void;
  onBuyNow: (
    item: ShopItemWithInfo,
    quantity: number,
    characterId: number,
    totalPrice: number,
    selectedFairies?: number[],
  ) => void;
  directPurchaseLoading: boolean;
  directPurchaseError: string | null;
  t: (key: string, values?: Record<string, string | number>) => string;
}

export function ShopItemDialog({
  item,
  open,
  onOpenChange,
  characters,
  onAddToCart,
  onBuyNow,
  directPurchaseLoading,
  directPurchaseError,
  t,
}: ShopItemDialogProps) {
  const [selectedCharacterId, setSelectedCharacterId] = useState("");
  const [selectedFairies, setSelectedFairies] = useState<number[]>([]);
  const [starterPackSelectionError, setStarterPackSelectionError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [characterWarningOpen, setCharacterWarningOpen] = useState(false);

  useEffect(() => {
    setSelectedFairies([]);
    setStarterPackSelectionError(null);
  }, [item?.id]);

  if (!item) return null;

  const hasCharacters = characters.length > 0;
  const isStarterPack = isStarterPackVnum(item.vnum);
  const unitPrice = getDiscountedPrice(item.price, item.discountPercent);
  const totalPrice = unitPrice * quantity;
  const descriptionLines = getShopItemDescriptionLines(item.description, {
    hiddenLines: isStarterPack ? ["1x Rainbow Pearl"] : undefined,
    preserveMetadataSections: isStarterPack,
  });
  const displayName = formatShopItemName(item.name, item.quantity);
  const hasRequiredFairySelection =
    !isStarterPack || selectedFairies.length === STARTER_PACK_FAIRY_SELECTION_COUNT;

  const getSelectedFairiesForPurchase = () =>
    isStarterPack ? [...selectedFairies] : undefined;

  const toggleFairySelection = (vnum: number) => {
    setStarterPackSelectionError(null);
    setSelectedFairies((current) => {
      if (current.includes(vnum)) {
        return current.filter((entry) => entry !== vnum);
      }

      if (current.length >= STARTER_PACK_FAIRY_SELECTION_COUNT) {
        return current;
      }

      return [...current, vnum];
    });
  };

  const handleAddToCart = () => {
    if (!selectedCharacterId) {
      setCharacterWarningOpen(true);
      return;
    }

    if (!hasRequiredFairySelection) {
      setStarterPackSelectionError(t("starterPackSelectionRequired"));
      return;
    }

    onAddToCart(
      item,
      quantity,
      Number(selectedCharacterId),
      getSelectedFairiesForPurchase(),
    );
    handleOpenChange(false);
  };

  const handleBuyNow = () => {
    if (!selectedCharacterId) {
      setCharacterWarningOpen(true);
      return;
    }

    if (!hasRequiredFairySelection) {
      setStarterPackSelectionError(t("starterPackSelectionRequired"));
      return;
    }

    onBuyNow(item, quantity, Number(selectedCharacterId), totalPrice, getSelectedFairiesForPurchase());
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setQuantity(1);
      setSelectedCharacterId("");
      setSelectedFairies([]);
      setStarterPackSelectionError(null);
      setCharacterWarningOpen(false);
    }

    onOpenChange(next);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          className="max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[12px] border border-[#9cc7ff] bg-white p-0 sm:max-w-[480px]"
          showCloseButton
        >
        <div className="flex items-center gap-3 px-5 pb-3 pt-4 sm:gap-4 sm:px-6 sm:pb-4 sm:pt-6">
          <div className="h-[44px] w-[44px] flex-shrink-0 sm:h-[50px] sm:w-[50px]">
            <Image
              src={item.iconUrl}
              alt={displayName}
              width={44}
              height={44}
              unoptimized
              className="h-full w-full object-contain"
            />
          </div>
          <DialogTitle className="pr-5 text-[22px] font-bold leading-[1.14] text-[#06142e] sm:pr-0 sm:text-[24px] lg:text-[32px]">
            {displayName}
          </DialogTitle>
        </div>

        <div className="mx-5 h-px bg-[#e0e7f1] sm:mx-6" />

        <DialogDescription className="space-y-1 px-5 py-3 text-[14px] leading-[1.35] text-[#06142e] sm:px-6">
          {descriptionLines.map((line, index) => (
            <span key={`${index}-${line}`} className="block">
              {line}
            </span>
          ))}
        </DialogDescription>

        {isStarterPack && (
          <div className="px-5 pb-3 sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[13px] font-bold uppercase tracking-normal text-[#06142e]">
                {t("starterPackFairiesTitle")}
              </p>
              <p className="text-[12px] font-bold text-[#52618b]">
                {t("starterPackFairiesCount", {
                  count: selectedFairies.length,
                  total: STARTER_PACK_FAIRY_SELECTION_COUNT,
                })}
              </p>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {STARTER_PACK_FAIRIES.map((fairy) => {
                const checked = selectedFairies.includes(fairy.vnum);
                const disabled =
                  !checked && selectedFairies.length >= STARTER_PACK_FAIRY_SELECTION_COUNT;

                return (
                  <label
                    key={fairy.vnum}
                    className={`flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[7px] border px-3 py-2 transition-colors ${
                      checked
                        ? "border-[#2f6fd8] bg-[#e8f1ff] text-[#06142e]"
                        : "border-[#d7e3f5] bg-[#f7f9fe] text-[#52618b]"
                    } ${disabled ? "cursor-default opacity-55" : "hover:border-[#5c94db]"}`}
                  >
                    <ArcaneCheckbox
                      checked={checked}
                      disabled={disabled}
                      onCheckedChange={() => toggleFairySelection(fairy.vnum)}
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-bold">
                        {fairy.name}
                      </span>
                      <span className="block text-[11px] font-semibold">
                        {fairy.element}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-[minmax(0,1fr)_112px] items-center gap-2 px-5 pb-3 sm:gap-3 sm:px-6">
          <Select
            disabled={!hasCharacters}
            value={selectedCharacterId}
            onValueChange={(value) => {
              if (value) setSelectedCharacterId(value);
            }}
          >
            <SelectTrigger
              disabled={!hasCharacters}
              className="!h-[40px] w-full min-w-0 rounded-[6px] border-none bg-[#cad3e1] text-[13px] text-[#06142e]"
            >
              <span className="flex flex-1 truncate text-left">
                {!hasCharacters
                  ? t("noCharactersAvailable")
                  : selectedCharacterId
                  ? (() => {
                      const character = characters.find(
                        (entry) => String(entry.id) === selectedCharacterId,
                      );

                      return character
                        ? formatCharacterLabel(character)
                        : t("selectOne");
                    })()
                  : t("selectOne")}
              </span>
            </SelectTrigger>
            {hasCharacters && (
              <SelectContent className="border-[#cad3e1] bg-white">
                {characters.map((character) => (
                  <SelectItem key={character.id} value={String(character.id)}>
                    {formatCharacterLabel(character)}
                  </SelectItem>
                ))}
              </SelectContent>
            )}
          </Select>

          <div className="grid h-[40px] w-[112px] shrink-0 grid-cols-[36px_40px_36px] items-center overflow-hidden rounded-[6px] bg-gradient-to-b from-[#20b8ff] via-[#1589ee] to-[#2f6fd8] shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_3px_8px_rgba(34,95,170,0.25)]">
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="flex h-full w-[36px] cursor-pointer items-center justify-center text-[18px] font-bold text-white transition-colors hover:bg-[#0f74db]/65 active:bg-[#0b62bf]/75"
            >
              -
            </button>
            <span className="flex h-full w-[40px] items-center justify-center border-x border-white/30 text-center text-[14px] font-bold text-white">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((current) => current + 1)}
              className="flex h-full w-[36px] cursor-pointer items-center justify-center text-[18px] font-bold text-white transition-colors hover:bg-[#0f74db]/65 active:bg-[#0b62bf]/75"
            >
              +
            </button>
          </div>
        </div>

        <div className="mx-5 h-px bg-[#e0e7f1] sm:mx-6" />

        <div className="flex items-center justify-between px-5 py-3 sm:px-6 sm:py-4">
          <span className="text-[18px] font-bold text-[#0e1838] lg:text-[20px]">
            {t("totalAmount")}
          </span>
          <ShopPriceBadge amount={totalPrice} />
        </div>

        {(starterPackSelectionError || directPurchaseError) && (
          <div className="mx-5 mb-3 rounded-[8px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] font-semibold text-red-700 sm:mx-6">
            {starterPackSelectionError || directPurchaseError}
          </div>
        )}

        <div className="flex flex-col items-center justify-center gap-3 px-5 pb-4 sm:px-6 sm:pb-6">
          <ArcaneButton
            type="button"
            onClick={handleAddToCart}
            size="login"
            variant="primary"
          >
            {t("addToCart")}
          </ArcaneButton>
          <ArcaneButton
            type="button"
            onClick={handleBuyNow}
            size="login"
            variant="primary"
            disabled={directPurchaseLoading}
          >
            {directPurchaseLoading ? t("buyingNow") : t("buyNow")}
          </ArcaneButton>
        </div>
        </DialogContent>
      </Dialog>
      <CharacterSelectionWarningDialog
        open={characterWarningOpen}
        onOpenChange={setCharacterWarningOpen}
        title={t("noCharacterSelected")}
        message={hasCharacters ? t("characterRequired") : t("noCharactersAvailable")}
        actionLabel={t("selectOne")}
      />
    </>
  );
}
