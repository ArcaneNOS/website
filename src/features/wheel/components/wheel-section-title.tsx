"use client";

import Image from "next/image";
import { imgWheelSectionTitleIcon } from "@/lib/assets";

interface WheelSectionTitleProps {
  title: string;
  subtitle?: string;
}

export function WheelSectionTitle({ title, subtitle }: WheelSectionTitleProps) {
  return (
    <div className="flex items-start gap-[11px]">
      <Image
        src={imgWheelSectionTitleIcon}
        alt=""
        width={14}
        height={14}
        unoptimized
        className="mt-[7px] size-[14px] shrink-0"
      />
      <div>
        <h3 className="text-[22px] font-semibold leading-normal text-white sm:text-[24px]">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-[-1px] text-[14px] font-semibold leading-normal text-[#a4b4cb]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
