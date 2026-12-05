export interface ChangeEmailResponse {
  success: boolean;
  email?: string;
  error?: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  error?: string;
}

export interface TwoFactorStatusResponse {
  success: boolean;
  enabled: boolean;
  error?: string;
}

export interface TwoFactorSetupResponse {
  success: boolean;
  secret?: string;
  provisioningUri?: string;
  error?: string;
}
