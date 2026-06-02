import Image from "next/image"
import Link from "next/link"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"
import { imgButton, imgNewsButton } from "@/lib/assets"

const arcaneButtonVariants = cva(
  "group/arcane-button relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-none border-none bg-transparent p-0 text-center whitespace-nowrap outline-none transition-opacity duration-200 ease-out disabled:cursor-default disabled:opacity-70",
  {
    variants: {
      variant: {
        primary: "text-white font-bold",
        accent: "text-[#d5faf9] font-extrabold",
      },
      tone: {
        default: "",
        muted: "text-[#d6d8e2]",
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
      tone: "default",
      size: "default",
    },
  }
)

interface ArcaneButtonProps
  extends ButtonPrimitive.Props,
    VariantProps<typeof arcaneButtonVariants> {}

function ArcaneButtonContent({
  children,
  isDisabled,
  tone,
  variant,
}: {
  children: ReactNode
  isDisabled: boolean
  tone: NonNullable<ArcaneButtonProps["tone"]>
  variant: NonNullable<ArcaneButtonProps["variant"]>
}) {
  const bgImage = variant === "accent" ? imgNewsButton : imgButton
  const textShadow =
    tone === "muted"
      ? "0px 2px 4px rgba(16,24,48,0.35)"
      : variant === "accent"
      ? "0px 0px 26px rgba(82,221,217,0.45), 0px 4px 5px rgba(50,58,169,0.6)"
      : "0px 4px 4px rgba(50,58,169,0.7)"

  return (
    <>
      <Image
        src={bgImage}
        alt=""
        fill
        unoptimized
        className={cn(
          "pointer-events-none object-cover transition-[filter,opacity,transform] duration-200 ease-out",
          tone === "muted"
            ? "grayscale brightness-[0.76] saturate-0 opacity-90"
            : "brightness-100 saturate-100",
          !isDisabled &&
            tone !== "muted" &&
            "group-hover/arcane-button:brightness-110 group-hover/arcane-button:saturate-[1.12] group-hover/arcane-button:scale-[1.01]",
          !isDisabled &&
            tone === "muted" &&
            "group-hover/arcane-button:brightness-[0.82] group-hover/arcane-button:scale-[1.01]",
        )}
      />
      <span
        className="relative z-10 transition-[color,opacity,transform] duration-200 ease-out"
        style={{ textShadow }}
      >
        {children}
      </span>
    </>
  )
}

function ArcaneButton({
  className,
  variant = "primary",
  tone = "default",
  size = "default",
  children,
  ...props
}: ArcaneButtonProps) {
  const isDisabled = Boolean(props.disabled)
  const resolvedTone = tone ?? "default"
  const resolvedVariant = variant ?? "primary"

  return (
    <ButtonPrimitive
      data-slot="arcane-button"
      className={cn(arcaneButtonVariants({ variant, tone, size }), className)}
      {...props}
    >
      <ArcaneButtonContent
        isDisabled={isDisabled}
        tone={resolvedTone}
        variant={resolvedVariant}
      >
        {children}
      </ArcaneButtonContent>
    </ButtonPrimitive>
  )
}

interface ArcaneLinkButtonProps
  extends Omit<ComponentProps<typeof Link>, "className">,
    VariantProps<typeof arcaneButtonVariants> {
  className?: string
}

function ArcaneLinkButton({
  className,
  variant = "primary",
  tone = "default",
  size = "default",
  children,
  ...props
}: ArcaneLinkButtonProps) {
  const resolvedTone = tone ?? "default"
  const resolvedVariant = variant ?? "primary"

  return (
    <Link
      data-slot="arcane-link-button"
      className={cn(arcaneButtonVariants({ variant, tone, size }), className)}
      {...props}
    >
      <ArcaneButtonContent isDisabled={false} tone={resolvedTone} variant={resolvedVariant}>
        {children}
      </ArcaneButtonContent>
    </Link>
  )
}

export { ArcaneButton, ArcaneLinkButton, arcaneButtonVariants }
