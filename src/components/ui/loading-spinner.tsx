import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md";
  color?: "blue" | "white";
  className?: string;
}

const sizeClasses = {
  sm: "w-5 h-5",
  md: "w-8 h-8",
};

const colorClasses = {
  blue: "border-[#6bbcf3] border-t-transparent",
  white: "border-white border-t-transparent",
};

export function LoadingSpinner({ size = "md", color = "blue", className }: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "border-2 rounded-full animate-spin",
        sizeClasses[size],
        colorClasses[color],
        className,
      )}
    />
  );
}
