import Image from "next/image";
import { cn } from "@/lib/utils";

export type RewardState = "claimed" | "available" | "locked";

interface DailyRewardCardProps {
  day: number;
  dayTag: string;
  title: string;
  value: string;
  state: RewardState;
  imageSrc: string;
  statusLabel: string;
  isJackpot?: boolean;
}

export function DailyRewardCard({
  day,
  dayTag,
  title,
  value,
  state,
  imageSrc,
  statusLabel,
  isJackpot = false,
}: DailyRewardCardProps) {
  return (
    <article
      title={`${dayTag} ${day}: ${title} ${value} - ${statusLabel}`}
      className={cn(
        "relative flex min-h-[128px] flex-col items-center rounded-lg border p-2 text-center transition-colors",
        "bg-[#0a1535] hover:bg-[#0d1b3d]",
        isJackpot
          ? "border-[#fecc08]/60"
          : state === "available"
            ? "border-[#6bbcf3] bg-[#102a55]"
            : state === "claimed"
              ? "border-[#4ade80]/45"
              : "border-[#1a3a6a]",
      )}
    >
      <div className="flex w-full items-center justify-center">
        <span
          className={cn(
            "text-[10px] font-bold uppercase tracking-[0.12em]",
            isJackpot ? "text-[#fecc08]" : state === "available" ? "text-[#6bbcf3]" : "text-[#a4b4cb]",
          )}
        >
          {dayTag} {day.toString().padStart(2, "0")}
        </span>
      </div>

      <div
        className={cn(
          "mt-2 flex h-[62px] w-[62px] items-center justify-center rounded-md border bg-[#071632]",
          "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]",
          isJackpot
            ? "border-[#fecc08]/45"
            : state === "available"
              ? "border-[#6bbcf3]/55"
              : state === "claimed"
                ? "border-[#4ade80]/35"
                : "border-[#1a3a6a]",
        )}
      >
        <Image
          src={imageSrc}
          alt=""
          width={72}
          height={72}
          unoptimized
          className={cn(
            "h-auto w-auto object-contain",
            isJackpot ? "max-h-[58px]" : "max-h-[52px]",
            state === "locked" && !isJackpot && "opacity-60 saturate-75",
          )}
        />
      </div>

      <p className={cn("mt-2 text-[13px] font-extrabold", isJackpot ? "text-[#fecc08]" : "text-[#6bbcf3]")}>
        {value}
      </p>
      <p
        className={cn(
          "mt-auto pt-1 text-[9px] font-bold uppercase tracking-[0.12em]",
          isJackpot
            ? "text-[#fecc08]"
            : state === "available"
              ? "text-[#6bbcf3]"
              : state === "claimed"
                ? "text-[#4ade80]"
                : "text-[#7f90b2]",
        )}
      >
        {statusLabel}
      </p>
    </article>
  );
}
