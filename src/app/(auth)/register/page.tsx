import RegisterForm from "@/features/auth/register-form";
import { readRuntimeSetting } from "@/lib/runtime-settings";

export default function RegisterPage() {
  return <RegisterForm siteKey={readRuntimeSetting("NEXT_PUBLIC_TURNSTILE_SITE_KEY")} />;
}
