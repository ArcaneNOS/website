import Image from "next/image";
import { CheckmarkIcon } from "@/components/ui/checkmark-icon";
import { ArcaneButton } from "@/components/ui/arcane-button";
import { cn } from "@/lib/utils";

export type RewardState = "claimed" | "available" | "locked";

interface DailyRewardCardProps {
  day: number;
  dayTag: string;
  state: RewardState;
  imageSrc: string;
  statusLabel: string;
  buttonLabel: string;
  buttonTone?: "default" | "muted";
  buttonDisabled?: boolean;
  isJackpot?: boolean;
}

export function DailyRewardCard({
  day,
  dayTag,
  state,
  imageSrc,
  statusLabel,
  buttonLabel,
  buttonTone = "default",
  buttonDisabled = false,
  isJackpot = false,
}: DailyRewardCardProps) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col items-center rounded-[6px] border p-4 text-center transition-all",
        "bg-[#0a1a3a]/80",
        isJackpot
          ? "border-[rgba(254,204,8,0.65)] hover:border-[rgba(254,204,8,0.9)] hover:bg-[#0e2148]/90"
          : state === "available"
          ? "border-[rgba(107,188,243,1)] bg-[#0e2148]/90 hover:border-[rgba(107,188,243,1)]"
          : state === "claimed"
          ? "border-[rgba(107,188,243,0.7)] hover:border-[rgba(107,188,243,0.88)]"
          : "border-[rgba(107,188,243,0.4)] hover:border-[rgba(107,188,243,0.65)]",
      )}
    >
      <div className="flex w-full items-start justify-between gap-3">
        <p
          className={cn(
            "text-[11px] font-bold uppercase tracking-[0.18em]",
            isJackpot ? "text-[#fecc08]" : "text-[#9cc7ff]",
          )}
        >
          {dayTag} {day.toString().padStart(2, "0")}
        </p>

        <span
          className={cn(
            "inline-flex min-h-6 min-w-6 items-center justify-center rounded-full border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em]",
            isJackpot
              ? "border-[rgba(254,204,8,0.28)] bg-[rgba(254,204,8,0.12)] text-[#fecc08]"
              : state === "available"
              ? "border-[rgba(107,188,243,0.28)] bg-[rgba(107,188,243,0.12)] text-[#6bbcf3]"
              : state === "claimed"
              ? "border-[rgba(74,222,128,0.18)] bg-[#32c36c] text-white"
              : "border-[rgba(111,128,167,0.22)] bg-[rgba(111,128,167,0.12)] text-[#90a0c6]",
          )}
        >
          {state === "claimed" && !isJackpot ? (
            <CheckmarkIcon className="shrink-0" />
          ) : state === "available" ? (
            <span className="text-[10px] font-bold text-[#0a1a2a]">!</span>
          ) : (
            <span>{statusLabel}</span>
          )}
        </span>
      </div>

      <div className="mb-4 mt-5 flex h-[96px] w-[96px] items-center justify-center">
        <Image
          src={imageSrc}
          alt=""
          width={120}
          height={120}
          unoptimized
          className={cn(
            "w-auto object-contain",
            state === "locked" && !isJackpot && "opacity-72 saturate-75",
            isJackpot ? "h-[82px]" : "h-[74px]",
          )}
        />
      </div>

      <p
        className={cn(
          "mb-3 mt-1 min-h-[18px] text-[11px] font-medium uppercase tracking-[0.14em]",
          isJackpot
            ? "text-[#fecc08]"
            : state === "available"
            ? "text-[#6bbcf3]"
            : state === "claimed"
            ? "text-[#7dd39f]"
            : "text-[#7f8fb4]",
        )}
      >
        {statusLabel}
      </p>

      <div className="mt-auto w-full border-t border-[rgba(107,188,243,0.3)] pt-3">
        <ArcaneButton
          type="button"
          size="sm"
          tone={buttonTone}
          disabled={buttonDisabled}
          className="mx-auto"
        >
          {buttonLabel}
        </ArcaneButton>
      </div>
    </article>
  );
}
