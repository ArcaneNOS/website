"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm, Controller } from "react-hook-form";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { z } from "zod";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { AuthCard } from "@/components/auth/auth-card";
import { SocialIcon } from "@/components/auth/social-icon";
import { ArcaneButton } from "@/components/ui/arcane-button";
import { Input } from "@/components/ui/input";
import { Field, FieldError } from "@/components/ui/field";
import { useAuth } from "@/components/providers/auth-provider";
import { inputClassName } from "@/lib/utils";
import { buildRegisterHref, resolvePostLoginPath } from "@/lib/auth-redirect";
import { DISCORD_INVITE_URL } from "@/lib/social-links";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAADnWqYBs3gJvQ_mb";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
  twoFactorCode: z.string().optional(),
  rememberMe: z.boolean(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const t = useTranslations("auth");
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [needsTwoFactor, setNeedsTwoFactor] = useState(false);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const nextPath = resolvePostLoginPath(searchParams.get("next"));
  const registerHref = buildRegisterHref(searchParams.get("next"));

  const form = useForm<LoginFormData>({
    resolver: standardSchemaResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
      twoFactorCode: "",
      rememberMe: false,
    },
  });

  function resetCaptcha() {
    setCaptchaToken(null);
    turnstileRef.current?.reset();
  }

  async function onSubmit(data: LoginFormData) {
    setServerError(null);

    if (!captchaToken) {
      setServerError("Please complete the captcha");
      return;
    }

    const twoFactorCode = data.twoFactorCode?.trim();
    if (needsTwoFactor && !/^\d{6}$/.test(twoFactorCode ?? "")) {
      setServerError("Enter the 6-digit code from Google Authenticator");
      return;
    }

    try {
      const result = await login(
        data.username,
        data.password,
        captchaToken,
        data.rememberMe,
        needsTwoFactor ? twoFactorCode : undefined,
      );
      if (result.success) {
        router.replace(nextPath);
      } else if (result.requiresTwoFactor) {
        setNeedsTwoFactor(true);
        setServerError("Enter the 6-digit code from Google Authenticator");
        resetCaptcha();
      } else {
        setServerError(result.error || "Login failed");
        resetCaptcha();
      }
    } catch {
      setServerError("An unexpected error occurred");
      resetCaptcha();
    }
  }

  return (
    <AuthCard>
      <form onSubmit={(e) => form.handleSubmit(onSubmit)(e)} className="flex flex-col items-center">
        <h1 className="text-[32px] font-semibold text-[#06142e] mb-8">
          {t("signInTitle")}
        </h1>

        {serverError && (
          <div className="w-full mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm text-center">
            {serverError}
          </div>
        )}

        <Controller
          name="username"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="mb-4">
              <Input
                {...field}
                id={field.name}
                type="text"
                placeholder={t("usernameEmail")}
                aria-invalid={fieldState.invalid}
                className={inputClassName}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="mb-4">
              <Input
                {...field}
                id={field.name}
                type="password"
                placeholder={t("password")}
                aria-invalid={fieldState.invalid}
                className={inputClassName}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {needsTwoFactor && (
          <Controller
            name="twoFactorCode"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="mb-4">
                <Input
                  {...field}
                  id={field.name}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="Enter the 6-digit code"
                  aria-invalid={fieldState.invalid}
                  className={inputClassName}
                  onChange={(event) => field.onChange(event.target.value.replace(/\D/g, "").slice(0, 6))}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        )}

        <Controller
          name="rememberMe"
          control={form.control}
          render={({ field }) => (
            <label htmlFor="rememberMe" className="flex items-center gap-2 self-start mb-6 cursor-pointer">
              <input
                id="rememberMe"
                name={field.name}
                ref={field.ref}
                type="checkbox"
                checked={field.value}
                onBlur={field.onBlur}
                onChange={(e) => field.onChange(e.target.checked)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`w-[18px] h-[18px] rounded border-2 flex items-center justify-center transition-colors ${
                  field.value ? "bg-[#37467f] border-[#37467f]" : "border-[#c8d3e8] bg-white"
                }`}
              >
                {field.value && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className="text-[13px] font-medium text-[#2e3a6b]">
                {t("rememberMe")}
              </span>
            </label>
          )}
        />

        <div className="mb-4">
          <Turnstile
            ref={turnstileRef}
            siteKey={TURNSTILE_SITE_KEY}
            onSuccess={setCaptchaToken}
            onExpire={() => setCaptchaToken(null)}
            options={{ theme: "light", size: "normal" }}
          />
        </div>

        <ArcaneButton type="submit" variant="primary" size="login" disabled={form.formState.isSubmitting || !captchaToken}>
          {form.formState.isSubmitting ? "..." : needsTwoFactor ? "VERIFY" : t("loginButton")}
        </ArcaneButton>

        <div className="mt-6 flex flex-col items-center gap-2">
          <p className="text-[13px] text-[#2e3a6b]">
            {t("noAccount")}{" "}
            <Link href={registerHref} className="font-bold text-[#37467f] hover:underline">
              {t("signUpLink")}
            </Link>{" "}
            {t("noAccountSuffix")}
          </p>
        </div>

        <div className="w-full h-px bg-[#c8d3e8] my-6" />

        <div className="flex items-center gap-4">
          <SocialIcon href={DISCORD_INVITE_URL} label="Discord">
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none"><path d="M18.59 1.337A18.09 18.09 0 0 0 14.135 0a12.7 12.7 0 0 0-.576 1.178 16.83 16.83 0 0 0-5.02 0A12.6 12.6 0 0 0 7.964 0 18.05 18.05 0 0 0 3.507 1.34C.505 5.89-.31 10.327.098 14.704A18.22 18.22 0 0 0 5.651 16a13.73 13.73 0 0 0 1.206-1.96 11.83 11.83 0 0 1-1.9-.912c.159-.116.315-.237.466-.361a12.97 12.97 0 0 0 11.154 0c.152.128.308.249.466.361a11.87 11.87 0 0 1-1.904.914A13.64 13.64 0 0 0 16.345 16a18.19 18.19 0 0 0 5.557-1.296c.483-5.028-.815-9.424-3.413-13.367ZM7.352 12.039c-1.155 0-2.105-1.06-2.105-2.36 0-1.3.924-2.365 2.105-2.365 1.18 0 2.124 1.065 2.105 2.365-.02 1.3-.93 2.36-2.105 2.36Zm7.392 0c-1.155 0-2.1-1.06-2.1-2.36 0-1.3.924-2.365 2.1-2.365 1.176 0 2.12 1.065 2.1 2.365-.019 1.3-.928 2.36-2.1 2.36Z" fill="#37467f"/></svg>
          </SocialIcon>
        </div>
      </form>
    </AuthCard>
  );
}
