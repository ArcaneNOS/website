import { requestJson } from "@/lib/http/client";
import type { ChangeEmailResponse, ChangePasswordResponse, TwoFactorSetupResponse, TwoFactorStatusResponse } from "@/features/account/types";

export async function changeEmail(
  password: string,
  newEmail: string,
): Promise<ChangeEmailResponse> {
  return requestJson("/api/user/email", { method: "PUT", body: { password, newEmail } });
}

export async function changePassword(
  currentPassword: string,
  newPassword: string,
): Promise<ChangePasswordResponse> {
  return requestJson("/api/user/password", { method: "PUT", body: { currentPassword, newPassword } });
}

export async function getTwoFactorStatus(): Promise<TwoFactorStatusResponse> {
  return requestJson("/api/user/two-factor");
}

export async function beginTwoFactorSetup(password: string): Promise<TwoFactorSetupResponse> {
  return requestJson("/api/user/two-factor/setup", { method: "POST", body: { password } });
}

export async function enableTwoFactor(code: string): Promise<TwoFactorStatusResponse> {
  return requestJson("/api/user/two-factor/enable", { method: "POST", body: { code } });
}

export async function disableTwoFactor(password: string, code: string): Promise<TwoFactorStatusResponse> {
  return requestJson("/api/user/two-factor/disable", { method: "POST", body: { password, code } });
}
