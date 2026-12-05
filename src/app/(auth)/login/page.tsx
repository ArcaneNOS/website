import LoginForm from "@/features/auth/login-form";
import { readRuntimeSetting } from "@/lib/runtime-settings";

export default function LoginPage() {
  return <LoginForm siteKey={readRuntimeSetting("NEXT_PUBLIC_TURNSTILE_SITE_KEY")} />;
}
