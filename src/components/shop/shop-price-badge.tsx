import Image from "next/image";
import { imgIconCoins } from "@/lib/assets";

const coinAmountFormatter = new Intl.NumberFormat("fr-FR");

type ShopPriceBadgeSize = "sm" | "lg";

const sizeClasses = {
  sm: {
    wrapper: "gap-[5px] rounded-[5px] px-2 py-[3px]",
    icon: "h-[18px] w-[18px]",
    text: "text-[13px] leading-none",
    iconSize: 18,
  },
  lg: {
    wrapper: "gap-2 rounded-[8px] px-3 py-1.5",
    icon: "h-[26px] w-[26px]",
    text: "text-[28px] leading-none lg:text-[32px]",
    iconSize: 26,
  },
} as const;

interface ShopPriceBadgeProps {
  amount: number;
  size?: ShopPriceBadgeSize;
  className?: string;
}

export function ShopPriceBadge({
  amount,
  size = "lg",
  className = "",
}: ShopPriceBadgeProps) {
  const classes = sizeClasses[size];

  return (
    <span
      className={`inline-flex items-center bg-[#071a3f] text-[#ffda45] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12),0_4px_12px_rgba(7,26,63,0.18)] ${classes.wrapper} ${className}`}
    >
      <Image
        src={imgIconCoins}
        alt=""
        width={classes.iconSize}
        height={classes.iconSize}
        unoptimized
        className={`shrink-0 ${classes.icon}`}
      />
      <span className={`font-bold tabular-nums ${classes.text}`}>
        {coinAmountFormatter.format(amount)}
      </span>
    </span>
  );
}
