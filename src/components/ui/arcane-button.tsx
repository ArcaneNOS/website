import Image from "next/image"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { imgButton, imgNewsButton } from "@/lib/assets"

const arcaneButtonVariants = cva(
  "relative overflow-hidden rounded-none border-none bg-transparent p-0 hover:bg-transparent hover:opacity-90 transition-opacity cursor-pointer",
  {
    variants: {
      variant: {
        primary: "text-white font-bold",
        accent: "text-[#d5faf9] font-extrabold",
      },
      size: {
        default: "w-[140px] h-[34px] text-[14px] lg:w-[184px] lg:h-[40px] lg:text-[16px]",
        sm: "w-[120px] h-[30px] text-[12px] lg:w-[150px] lg:h-[36px] lg:text-[14px]",
        lg: "w-[200px] h-[50px] text-[16px] sm:w-[240px] sm:h-[58px] lg:w-[278px] lg:h-[68px] lg:text-[20px]",
        xl: "w-[240px] h-[64px] text-[18px] sm:w-[280px] sm:h-[74px] lg:w-[339px] lg:h-[88px] lg:text-[24px]",
        login: "w-[180px] h-[48px] text-[16px] lg:w-[235px] lg:h-[61px] lg:text-[20px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

interface ArcaneButtonProps
  extends Omit<React.ComponentProps<typeof Button>, "variant" | "size">,
    VariantProps<typeof arcaneButtonVariants> {}

function ArcaneButton({
  className,
  variant = "primary",
  size = "default",
  children,
  ...props
}: ArcaneButtonProps) {
  const bgImage = variant === "accent" ? imgNewsButton : imgButton
  const textShadow =
    variant === "accent"
      ? "0px 0px 26px rgba(82,221,217,0.45), 0px 4px 5px rgba(50,58,169,0.6)"
      : "0px 4px 4px rgba(50,58,169,0.7)"

  return (
    <Button
      variant="ghost"
      className={cn(arcaneButtonVariants({ variant, size }), className)}
      {...props}
    >
      <Image
        src={bgImage}
        alt=""
        fill
        unoptimized
        className="object-cover pointer-events-none"
      />
      <span
        className="relative z-10 text-center whitespace-nowrap"
        style={{ textShadow }}
      >
        {children}
      </span>
    </Button>
  )
}

export { ArcaneButton, arcaneButtonVariants }
