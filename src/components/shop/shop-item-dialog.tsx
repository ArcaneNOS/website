"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { imgIconCoins } from "@/lib/assets";
import type { Character } from "@/types/api";
import { getDiscountedPrice, type ShopItemWithInfo } from "@/components/shop/shop-item-grid";

interface ShopItemDialogProps {
  item: ShopItemWithInfo | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  characters: Character[];
  onPurchase: (vnum: number, characterId: number, quantity: number) => Promise<void>;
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
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>("");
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
        className="sm:max-w-[480px] bg-white border border-[#9cc7ff] rounded-[12px] p-0 overflow-hidden"
        showCloseButton
      >
        {/* Header */}
        <div className="flex items-center gap-4 px-6 pt-6 pb-4">
          <div className="w-[50px] h-[50px] flex-shrink-0">
            <Image
              src={item.iconUrl}
              alt={item.name}
              width={50}
              height={50}
              unoptimized
              className="object-contain"
            />
          </div>
          <DialogTitle className="text-[#06142e] font-bold text-[24px] lg:text-[32px] leading-tight">
            {item.name}
          </DialogTitle>
        </div>

        {/* Separator */}
        <div className="h-px bg-[#e0e7f1] mx-6" />

        {/* Description */}
        <DialogDescription className="px-6 py-3 text-[#06142e] text-[14px]">
          {item.description || ""}
        </DialogDescription>

        {/* Character select + Quantity */}
        <div className="flex items-center gap-3 px-6 pb-3">
          {/* Character select */}
          <Select value={selectedCharacterId} onValueChange={(v) => { if (v) setSelectedCharacterId(v); }}>
            <SelectTrigger className="flex-1 h-[40px] bg-[#cad3e1] border-none rounded-[6px] text-[13px] text-[#06142e]">
              <span className="flex flex-1 text-left truncate">
                {selectedCharacterId
                  ? (() => {
                      const char = characters.find((c) => String(c.id) === selectedCharacterId);
                      return char ? `${char.name} (Lv.${char.level})` : t("selectOne");
                    })()
                  : t("selectOne")}
              </span>
            </SelectTrigger>
            <SelectContent className="bg-white border-[#cad3e1]">
              {characters.map((char) => (
                <SelectItem key={char.id} value={String(char.id)}>
                  {char.name} (Lv.{char.level})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Quantity selector */}
          <div className="flex items-center gap-0 bg-[#9cc7ff] rounded-[6px] h-[40px] overflow-hidden">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-[36px] h-full flex items-center justify-center text-white font-bold text-[18px] hover:bg-[#7ab3f0] transition-colors cursor-pointer"
            >
              −
            </button>
            <span className="w-[40px] text-center text-white font-bold text-[14px]">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-[36px] h-full flex items-center justify-center text-white font-bold text-[18px] hover:bg-[#7ab3f0] transition-colors cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        {/* Coupon code */}
        <div className="px-6 pb-3">
          <input
            type="text"
            placeholder={t("couponPlaceholder")}
            className="w-full h-[40px] bg-[#0e1838] rounded-[8px] px-4 text-[13px] text-white placeholder:text-[#6b7a99] outline-none"
          />
        </div>

        {/* Terms checkbox */}
        <div className="px-6 pb-3">
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={termsAgreed}
              onChange={(e) => setTermsAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded accent-[#5c94db]"
            />
            <span className="text-[12px] text-[#06142e] leading-tight">
              {t("termsCheckbox")}{" "}
              <a href="#" className="text-[#5c94db] underline">
                {t("termsOfService")}
              </a>{" "}
              {t("and")}{" "}
              <a href="#" className="text-[#5c94db] underline">
                {t("privacyPolicy")}
              </a>
            </span>
          </label>
        </div>

        {/* Separator */}
        <div className="h-px bg-[#e0e7f1] mx-6" />

        {/* Total amount */}
        <div className="flex items-center justify-between px-6 py-4">
          <span className="text-[#0e1838] font-bold text-[18px] lg:text-[20px]">
            {t("totalAmount")}
          </span>
          <div className="flex items-center gap-2">
            <Image src={imgIconCoins} alt="" width={26} height={26} unoptimized />
            <span className="text-[#5c94db] font-bold text-[28px] lg:text-[32px]">
              {totalPrice}
            </span>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="px-6 pb-2">
            <p className="text-red-500 text-[12px]">{error}</p>
          </div>
        )}

        {/* Add to cart button */}
        <div className="px-6 pb-6">
          <button
            onClick={handlePurchase}
            disabled={purchaseLoading}
            className="w-full h-[48px] bg-[#5c94db] hover:bg-[#4a80c7] disabled:opacity-50 rounded-[8px] text-white font-bold text-[16px] transition-colors cursor-pointer disabled:cursor-not-allowed"
            style={{ textShadow: "0 1px 2px rgba(0,0,0,0.3)" }}
          >
            {purchaseLoading ? t("loading") : t("addToCart")}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
