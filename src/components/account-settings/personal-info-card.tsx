"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { z } from "zod";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { SettingsCard } from "./settings-card";
import { ArcaneButton } from "@/components/ui/arcane-button";
import { Input } from "@/components/ui/input";
import { Field, FieldError } from "@/components/ui/field";
import { useAuth } from "@/components/providers/auth-provider";
import { inputClassName } from "@/lib/utils";
import * as userService from "@/services/user.service";

const emailSchema = z.object({
  newEmail: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type EmailFormData = z.infer<typeof emailSchema>;

export function PersonalInfoCard() {
  const t = useTranslations("accountSettings");
  const { user } = useAuth();
  const [emailExpanded, setEmailExpanded] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm<EmailFormData>({
    resolver: standardSchemaResolver(emailSchema),
    defaultValues: {
      newEmail: "",
      password: "",
    },
  });

  async function onSubmit(data: EmailFormData) {
    setServerError(null);
    setSuccessMessage(null);

    try {
      const result = await userService.changeEmail(data.password, data.newEmail);
      if (result.success) {
        setSuccessMessage(t("emailChangeSuccess"));
        form.reset();
      } else {
        setServerError(result.error || "Email change failed");
      }
    } catch {
      setServerError("An unexpected error occurred");
    }
  }

  return (
    <SettingsCard title={t("personalInfo")}>
      {/* Username row */}
      <div className="flex items-center justify-between py-3 border-b border-[#c8d3e8]">
        <div>
          <p className="text-[13px] text-[#2e3a6b]/60 font-medium">{t("username")}</p>
          <p className="text-[15px] font-semibold text-[#06142e]">{user?.accountName}</p>
        </div>
        <button className="text-[13px] font-semibold text-[#37467f] opacity-50 cursor-not-allowed" disabled>
          {t("change")}
        </button>
      </div>

      {/* Mobile Number row */}
      <div className="flex items-center justify-between py-3 border-b border-[#c8d3e8]">
        <div>
          <p className="text-[13px] text-[#2e3a6b]/60 font-medium">{t("mobileNumber")}</p>
          <p className="text-[15px] font-semibold text-[#06142e]/40">{t("notSet")}</p>
        </div>
        <button className="text-[13px] font-semibold text-[#37467f] opacity-50 cursor-not-allowed" disabled>
          {t("change")}
        </button>
      </div>

      {/* Email Address section */}
      <div className="py-3">
        <button
          type="button"
          className="flex items-center justify-between w-full cursor-pointer"
          onClick={() => setEmailExpanded(!emailExpanded)}
        >
          <div className="text-left">
            <p className="text-[13px] text-[#2e3a6b]/60 font-medium">{t("emailAddress")}</p>
            <p className="text-[15px] font-semibold text-[#06142e]">{user?.email || t("notSet")}</p>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-[#37467f] transition-transform ${emailExpanded ? "rotate-180" : ""}`}
          />
        </button>

        {emailExpanded && (
          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 space-y-4">
            <p className="text-[13px] text-[#2e3a6b]/60">{t("emailDescription")}</p>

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

            <Controller
              name="newEmail"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Input
                    {...field}
                    id={field.name}
                    type="email"
                    placeholder={t("emailPlaceholder")}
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
                <Field data-invalid={fieldState.invalid}>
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

            <ArcaneButton type="submit" variant="primary" size="default" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "..." : t("change")}
            </ArcaneButton>
          </form>
        )}
      </div>
    </SettingsCard>
  );
}
