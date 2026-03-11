"use client";

import { ClipboardList } from "lucide-react";

interface WheelSectionTitleProps {
  title: string;
  subtitle?: string;
}

export function WheelSectionTitle({ title, subtitle }: WheelSectionTitleProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="shrink-0 mt-0.5">
        <ClipboardList size={22} className="text-[#6bbcf3]" />
      </div>
      <div>
        <h3 className="text-white font-semibold text-[18px] sm:text-[20px]">{title}</h3>
        {subtitle && (
          <p className="text-[#a4b4cb] text-[13px] sm:text-[14px] mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
