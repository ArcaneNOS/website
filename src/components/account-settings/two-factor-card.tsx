"use client";

import { useEffect, useState } from "react";
import { Copy } from "lucide-react";
import { SettingsCard } from "./settings-card";
import { ArcaneButton } from "@/components/ui/arcane-button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/providers/auth-provider";
import { inputClassName } from "@/lib/utils";
import * as userService from "@/services/user.service";

function normalizeCode(value: string): string {
  return value.replace(/\D/g, "").slice(0, 6);
}

export function TwoFactorCard() {
  const { refreshUser } = useAuth();
  const [enabled, setEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [setupPassword, setSetupPassword] = useState("");
  const [setupCode, setSetupCode] = useState("");
  const [disablePassword, setDisablePassword] = useState("");
  const [disableCode, setDisableCode] = useState("");
  const [secret, setSecret] = useState<string | null>(null);
  const [provisioningUri, setProvisioningUri] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadStatus() {
      try {
        const result = await userService.getTwoFactorStatus();
        if (!isMounted) return;

        if (result.success) {
          setEnabled(result.enabled);
        } else {
          setServerError(result.error || "Failed to load two-factor status");
        }
      } catch {
        if (isMounted) {
          setServerError("Failed to load two-factor status");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadStatus();
    return () => {
      isMounted = false;
    };
  }, []);

  function clearMessages() {
    setServerError(null);
    setSuccessMessage(null);
  }

  async function startSetup() {
    clearMessages();

    if (!setupPassword) {
      setServerError("Password is required");
      return;
    }

    setIsSaving(true);
    try {
      const result = await userService.beginTwoFactorSetup(setupPassword);
      if (result.success && result.secret && result.provisioningUri) {
        setSecret(result.secret);
        setProvisioningUri(result.provisioningUri);
        setSetupPassword("");
        setSuccessMessage("Two-factor setup key generated");
      } else {
        setServerError(result.error || "Two-factor setup failed");
      }
    } catch {
      setServerError("Two-factor setup failed");
    } finally {
      setIsSaving(false);
    }
  }

  async function enableTwoFactor() {
    clearMessages();

    if (!/^\d{6}$/.test(setupCode)) {
      setServerError("Enter the 6-digit code");
      return;
    }

    setIsSaving(true);
    try {
      const result = await userService.enableTwoFactor(setupCode);
      if (result.success) {
        setEnabled(result.enabled);
        setSetupCode("");
        setSecret(null);
        setProvisioningUri(null);
        setSuccessMessage("Two-factor authentication enabled");
        await refreshUser();
      } else {
        setServerError(result.error || "Two-factor enable failed");
      }
    } catch {
      setServerError("Two-factor enable failed");
    } finally {
      setIsSaving(false);
    }
  }

  async function disableTwoFactor() {
    clearMessages();

    if (!disablePassword) {
      setServerError("Password is required");
      return;
    }

    if (!/^\d{6}$/.test(disableCode)) {
      setServerError("Enter the 6-digit code");
      return;
    }

    setIsSaving(true);
    try {
      const result = await userService.disableTwoFactor(disablePassword, disableCode);
      if (result.success) {
        setEnabled(result.enabled);
        setDisablePassword("");
        setDisableCode("");
        setSuccessMessage("Two-factor authentication disabled");
        await refreshUser();
      } else {
        setServerError(result.error || "Two-factor disable failed");
      }
    } catch {
      setServerError("Two-factor disable failed");
    } finally {
      setIsSaving(false);
    }
  }

  async function copySecret() {
    if (!secret) return;
    await navigator.clipboard.writeText(secret);
    setSuccessMessage("Setup key copied");
  }

  return (
    <SettingsCard title="Two-factor authentication">
      {serverError && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm text-center">
          {serverError}
        </div>
      )}

      {successMessage && (
        <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm text-center">
          {successMessage}
        </div>
      )}

      <div className="flex items-center justify-between py-3 border-b border-[#c8d3e8] mb-6">
        <div>
          <p className="text-[13px] text-[#2e3a6b]/60 font-medium">Status</p>
          <p className="text-[15px] font-semibold text-[#06142e]">
            {isLoading ? "Loading..." : enabled ? "Enabled" : "Disabled"}
          </p>
        </div>
      </div>

      {!enabled && !secret && (
        <div className="space-y-4">
          <Input
            type="password"
            value={setupPassword}
            placeholder="Current password"
            className={inputClassName}
            onChange={(event) => setSetupPassword(event.target.value)}
          />
          <ArcaneButton type="button" variant="primary" size="default" disabled={isLoading || isSaving} onClick={startSetup}>
            {isSaving ? "..." : "SET UP"}
          </ArcaneButton>
        </div>
      )}

      {!enabled && secret && provisioningUri && (
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-[13px] font-semibold text-[#2e3a6b]">Setup key</p>
            <div className="flex items-stretch gap-2">
              <code className="min-h-[42px] flex-1 rounded-lg border border-[#c8d3e8] bg-white px-3 py-2 text-[13px] font-semibold text-[#06142e] break-all">
                {secret}
              </code>
              <button
                type="button"
                title="Copy setup key"
                className="h-[42px] w-[42px] rounded-lg border border-[#c8d3e8] bg-white text-[#37467f] flex items-center justify-center hover:bg-[#e8eef8]"
                onClick={copySecret}
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div>
            <p className="mb-2 text-[13px] font-semibold text-[#2e3a6b]">Provisioning URI</p>
            <Input readOnly value={provisioningUri} className={inputClassName} />
          </div>

          <Input
            type="text"
            inputMode="numeric"
            pattern="[0-9]{6}"
            maxLength={6}
            value={setupCode}
            placeholder="Authenticator code"
            className={inputClassName}
            onChange={(event) => setSetupCode(normalizeCode(event.target.value))}
          />

          <ArcaneButton type="button" variant="primary" size="default" disabled={isSaving} onClick={enableTwoFactor}>
            {isSaving ? "..." : "ENABLE"}
          </ArcaneButton>
        </div>
      )}

      {enabled && (
        <div className="space-y-4">
          <Input
            type="password"
            value={disablePassword}
            placeholder="Current password"
            className={inputClassName}
            onChange={(event) => setDisablePassword(event.target.value)}
          />
          <Input
            type="text"
            inputMode="numeric"
            pattern="[0-9]{6}"
            maxLength={6}
            value={disableCode}
            placeholder="Authenticator code"
            className={inputClassName}
            onChange={(event) => setDisableCode(normalizeCode(event.target.value))}
          />
          <ArcaneButton type="button" variant="primary" size="default" disabled={isSaving} onClick={disableTwoFactor}>
            {isSaving ? "..." : "DISABLE"}
          </ArcaneButton>
        </div>
      )}
    </SettingsCard>
  );
}
