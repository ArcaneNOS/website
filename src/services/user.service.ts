import type {
  ChangeEmailResponse,
  ChangePasswordResponse,
  TwoFactorSetupResponse,
  TwoFactorStatusResponse,
} from "@/types/api";

export async function changeEmail(
  password: string,
  newEmail: string,
): Promise<ChangeEmailResponse> {
  const res = await fetch("/api/user/email", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password, newEmail }),
  });
  return res.json();
}

export async function changePassword(
  currentPassword: string,
  newPassword: string,
): Promise<ChangePasswordResponse> {
  const res = await fetch("/api/user/password", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  return res.json();
}

export async function getTwoFactorStatus(): Promise<TwoFactorStatusResponse> {
  const res = await fetch("/api/user/two-factor", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  return res.json();
}

export async function beginTwoFactorSetup(password: string): Promise<TwoFactorSetupResponse> {
  const res = await fetch("/api/user/two-factor/setup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  return res.json();
}

export async function enableTwoFactor(code: string): Promise<TwoFactorStatusResponse> {
  const res = await fetch("/api/user/two-factor/enable", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });
  return res.json();
}

export async function disableTwoFactor(password: string, code: string): Promise<TwoFactorStatusResponse> {
  const res = await fetch("/api/user/two-factor/disable", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password, code }),
  });
  return res.json();
}
