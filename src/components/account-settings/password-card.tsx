"use client";

import { useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { SettingsCard } from "./settings-card";
import { ArcaneButton } from "@/components/ui/arcane-button";
import { Input } from "@/components/ui/input";
import { Field, FieldError } from "@/components/ui/field";
import { inputClassName } from "@/lib/utils";
import * as userService from "@/services/user.service";

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type PasswordFormData = z.infer<typeof passwordSchema>;

export function PasswordCard() {
  const t = useTranslations("accountSettings");
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<PasswordFormData>({
    resolver: standardSchemaResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: PasswordFormData) {
    setServerError(null);
    setSuccessMessage(null);

    try {
      const result = await userService.changePassword(data.currentPassword, data.newPassword);
      if (result.success) {
        setSuccessMessage(t("passwordChangeSuccess"));
        form.reset();
      } else {
        setServerError(result.error || "Password change failed");
      }
    } catch {
      setServerError("An unexpected error occurred");
    }
  }

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <SettingsCard title={t("password")}>
      {/* Password row */}
      <div className="flex items-center justify-between py-3 border-b border-[#c8d3e8] mb-6">
        <div>
          <p className="text-[13px] text-[#2e3a6b]/60 font-medium">{t("password")}</p>
          <p className="text-[15px] font-semibold text-[#06142e] tracking-wider">••••••••</p>
        </div>
        <button
          type="button"
          className="text-[13px] font-semibold text-[#37467f] hover:underline cursor-pointer"
          onClick={scrollToForm}
        >
          {t("change")}
        </button>
      </div>

      {/* Password change form */}
        <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {serverError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm text-center">
              {serverError}
            </div>
          )}

          {successMessage && (
            <div className="p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm text-center">
              {successMessage}
            </div>
          )}

          {/* Current Password */}
          <Controller
            name="currentPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <label className="text-[13px] font-semibold text-[#2e3a6b]" htmlFor={field.name}>
                  {t("password")}
                </label>
                <Input
                  {...field}
                  id={field.name}
                  type="password"
                  placeholder={t("passwordPlaceholder")}
                  aria-invalid={fieldState.invalid}
                  className={inputClassName}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* New Password */}
          <Controller
            name="newPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <label className="text-[13px] font-semibold text-[#2e3a6b]" htmlFor={field.name}>
                  {t("newPassword")}
                </label>
                <p className="text-[12px] text-[#2e3a6b]/60">{t("newPasswordDescription")}</p>
                <Input
                  {...field}
                  id={field.name}
                  type="password"
                  aria-invalid={fieldState.invalid}
                  className={inputClassName}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* Confirm Password */}
          <Controller
            name="confirmPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <label className="text-[13px] font-semibold text-[#2e3a6b]" htmlFor={field.name}>
                  {t("confirmNewPassword")}
                </label>
                <Input
                  {...field}
                  id={field.name}
                  type="password"
                  aria-invalid={fieldState.invalid}
                  className={inputClassName}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <ArcaneButton type="submit" variant="primary" size="default" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "..." : t("savePassword")}
          </ArcaneButton>
        </form>
    </SettingsCard>
  );
}
