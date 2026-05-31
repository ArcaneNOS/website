"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
import { imgIconCoins } from "@/lib/assets";
import type { Character } from "@/types/api";
import {
  getDiscountedPrice,
  type ShopItemWithInfo,
} from "@/components/shop/shop-item-grid";

interface ShopItemDialogProps {
  item: ShopItemWithInfo | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  characters: Character[];
  onPurchase: (
    vnum: number,
    characterId: number,
    quantity: number,
  ) => Promise<void>;
  t: (key: string) => string;
  purchaseLoading?: boolean;
}

export function ShopItemDialog({
  item,
  open,
  onOpenChange,
  characters,
  onPurchase,
  t,
  purchaseLoading,
}: ShopItemDialogProps) {
  const [selectedCharacterId, setSelectedCharacterId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!item) return null;

  const unitPrice = getDiscountedPrice(item.price, item.discountPercent);
  const totalPrice = unitPrice * quantity;

  const handlePurchase = async () => {
    if (!selectedCharacterId) {
      setError(t("noCharacterSelected"));
      return;
    }

    if (!termsAgreed) {
      setError(t("termsCheckbox"));
      return;
    }

    setError(null);
    await onPurchase(item.vnum, Number(selectedCharacterId), quantity);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setQuantity(1);
      setSelectedCharacterId("");
      setTermsAgreed(false);
      setError(null);
    }

    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="sm:max-w-[480px] overflow-hidden rounded-[12px] border border-[#9cc7ff] bg-white p-0"
        showCloseButton
      >
        <div className="flex items-center gap-4 px-6 pb-4 pt-6">
          <div className="h-[50px] w-[50px] flex-shrink-0">
            <Image
              src={item.iconUrl}
              alt={item.name}
              width={50}
              height={50}
              unoptimized
              className="object-contain"
            />
          </div>
          <DialogTitle className="text-[24px] leading-tight font-bold text-[#06142e] lg:text-[32px]">
            {item.name}
          </DialogTitle>
        </div>

        <div className="mx-6 h-px bg-[#e0e7f1]" />

        <DialogDescription className="px-6 py-3 text-[14px] text-[#06142e]">
          {item.description || ""}
        </DialogDescription>

        <div className="flex items-center gap-3 px-6 pb-3">
          <Select
            value={selectedCharacterId}
            onValueChange={(value) => {
              if (value) setSelectedCharacterId(value);
            }}
          >
            <SelectTrigger className="h-[40px] flex-1 rounded-[6px] border-none bg-[#cad3e1] text-[13px] text-[#06142e]">
              <span className="flex flex-1 truncate text-left">
                {selectedCharacterId
                  ? (() => {
                      const character = characters.find(
                        (entry) => String(entry.id) === selectedCharacterId,
                      );

                      return character
                        ? `${character.name} (Lv.${character.level})`
                        : t("selectOne");
                    })()
                  : t("selectOne")}
              </span>
            </SelectTrigger>
            <SelectContent className="border-[#cad3e1] bg-white">
              {characters.map((character) => (
                <SelectItem key={character.id} value={String(character.id)}>
                  {character.name} (Lv.{character.level})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex h-[40px] items-center gap-0 overflow-hidden rounded-[6px] bg-[#9cc7ff]">
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="flex h-full w-[36px] cursor-pointer items-center justify-center text-[18px] font-bold text-white transition-colors hover:bg-[#7ab3f0]"
            >
              -
            </button>
            <span className="w-[40px] text-center text-[14px] font-bold text-white">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((current) => current + 1)}
              className="flex h-full w-[36px] cursor-pointer items-center justify-center text-[18px] font-bold text-white transition-colors hover:bg-[#7ab3f0]"
            >
              +
            </button>
          </div>
        </div>

        <div className="px-6 pb-3">
          <label className="flex cursor-pointer items-start gap-2">
            <input
              type="checkbox"
              checked={termsAgreed}
              onChange={(event) => setTermsAgreed(event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded accent-[#5c94db]"
            />
            <span className="text-[12px] leading-tight text-[#06142e]">
              {t("termsCheckbox")}{" "}
              <Link
                href="/terms-of-service"
                onClick={(event) => event.stopPropagation()}
                className="text-[#5c94db] underline"
              >
                {t("termsOfService")}
              </Link>{" "}
              {t("and")}{" "}
              <Link
                href="/privacy-policy"
                onClick={(event) => event.stopPropagation()}
                className="text-[#5c94db] underline"
              >
                {t("privacyPolicy")}
              </Link>
            </span>
          </label>
        </div>

        <div className="mx-6 h-px bg-[#e0e7f1]" />

        <div className="flex items-center justify-between px-6 py-4">
          <span className="text-[18px] font-bold text-[#0e1838] lg:text-[20px]">
            {t("totalAmount")}
          </span>
          <div className="flex items-center gap-2">
            <Image src={imgIconCoins} alt="" width={26} height={26} unoptimized />
            <span className="text-[28px] font-bold text-[#5c94db] lg:text-[32px]">
              {totalPrice}
            </span>
          </div>
        </div>

        {error ? (
          <div className="px-6 pb-2">
            <p className="text-[12px] text-red-500">{error}</p>
          </div>
        ) : null}

        <div className="px-6 pb-6">
          <button
            type="button"
            onClick={handlePurchase}
            disabled={purchaseLoading}
            className="h-[48px] w-full cursor-pointer rounded-[8px] bg-[#5c94db] text-[16px] font-bold text-white transition-colors hover:bg-[#4a80c7] disabled:cursor-not-allowed disabled:opacity-50"
            style={{ textShadow: "0 1px 2px rgba(0,0,0,0.3)" }}
          >
            {purchaseLoading ? t("loading") : t("addToCart")}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
