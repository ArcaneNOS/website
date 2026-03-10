import Image from "next/image";
import {
  imgIconLeft,
  imgIconRight,
  imgIconDark,
  imgIconDarkRight,
} from "@/lib/assets";

interface SectionTitleProps {
  title: string;
  variant?: "light" | "dark";
}

export function SectionTitle({ title, variant = "light" }: SectionTitleProps) {
  const leftIcon = variant === "light" ? imgIconLeft : imgIconDark;
  const rightIcon = variant === "light" ? imgIconRight : imgIconDarkRight;
  const textColor = variant === "light" ? "text-white" : "text-[#2e3a6b]";

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4 lg:gap-[30px]">
      <Image
        src={leftIcon}
        alt=""
        width={127}
        height={24}
        unoptimized
        className="w-[60px] sm:w-[90px] lg:w-[127px] h-auto"
      />
      <h2
        className={`font-bold text-[24px] sm:text-[32px] lg:text-[40px] leading-normal whitespace-nowrap ${textColor}`}
        style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
      >
        {title}
      </h2>
      <Image
        src={rightIcon}
        alt=""
        width={128}
        height={24}
        unoptimized
        className="w-[60px] sm:w-[90px] lg:w-[127px] h-auto"
      />
    </div>
  );
}
