"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { AuthCard } from "@/components/auth/auth-card";
import { ArcaneButton } from "@/components/ui/arcane-button";
import { useAuth } from "@/components/providers/auth-provider";

export default function RegisterPage() {
  const t = useTranslations("auth");
  const router = useRouter();
  const { register } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!agreedTerms) return;
    setError(null);
    setLoading(true);

    try {
      const result = await register(username, email, password);
      if (result.success) {
        router.push("/login");
      } else {
        setError(result.error || "Registration failed");
      }
    } catch {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard>
        <form onSubmit={handleSubmit} className="flex flex-col items-center">
          {/* Title */}
          <h1 className="text-[32px] font-semibold text-[#06142e] mb-8">
            {t("signUpTitle")}
          </h1>

          {/* Error */}
          {error && (
            <div className="w-full mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm text-center">
              {error}
            </div>
          )}

          {/* Username input */}
          <div className="w-full mb-4">
            <input
              type="text"
              placeholder={t("usernameEmail")}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full h-[48px] px-4 rounded-xl border-2 border-[#c8d3e8] bg-[#e8edf7] text-[#2e3a6b] text-[14px] font-semibold placeholder:text-[#2e3a6b]/50 focus:outline-none focus:border-[#6bbcf3] transition-colors"
            />
          </div>

          {/* Email input */}
          <div className="w-full mb-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-[48px] px-4 rounded-xl border-2 border-[#c8d3e8] bg-[#e8edf7] text-[#2e3a6b] text-[14px] font-semibold placeholder:text-[#2e3a6b]/50 focus:outline-none focus:border-[#6bbcf3] transition-colors"
            />
          </div>

          {/* Password input */}
          <div className="w-full mb-4">
            <input
              type="password"
              placeholder={t("password")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full h-[48px] px-4 rounded-xl border-2 border-[#c8d3e8] bg-[#e8edf7] text-[#2e3a6b] text-[14px] font-semibold placeholder:text-[#2e3a6b]/50 focus:outline-none focus:border-[#6bbcf3] transition-colors"
            />
          </div>

          {/* Terms checkbox */}
          <label className="flex items-start gap-2 self-start mb-6 cursor-pointer">
            <div
              className={`w-[18px] h-[18px] rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                agreedTerms ? "bg-[#37467f] border-[#37467f]" : "border-[#c8d3e8] bg-white"
              }`}
              onClick={() => setAgreedTerms(!agreedTerms)}
            >
              {agreedTerms && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <input
              type="checkbox"
              checked={agreedTerms}
              onChange={(e) => setAgreedTerms(e.target.checked)}
              className="sr-only"
            />
            <span className="text-[13px] font-medium text-[#2e3a6b] leading-snug">
              {t("agreeTerms")}{" "}
              <a href="#" className="font-bold text-[#37467f] hover:underline">{t("termsOfService")}</a>
              {" "}{t("and")}{" "}
              <a href="#" className="font-bold text-[#37467f] hover:underline">{t("privacyPolicy")}</a>
            </span>
          </label>

          {/* Register button */}
          <ArcaneButton variant="primary" size="login" disabled={loading || !agreedTerms}>
            {loading ? "..." : t("registerButton")}
          </ArcaneButton>

          {/* Links */}
          <div className="mt-6 flex flex-col items-center gap-2">
            <p className="text-[13px] text-[#2e3a6b]">
              {t("hasAccount")}{" "}
              <Link href="/login" className="font-bold text-[#37467f] hover:underline">
                {t("logInLink")}
              </Link>
            </p>
            <a href="#" className="text-[13px] font-medium text-[#37467f] hover:underline">
              {t("cantSignUp")}
            </a>
          </div>

          {/* Separator */}
          <div className="w-full h-px bg-[#c8d3e8] my-6" />

          {/* Social section */}
          <div className="flex items-center gap-4">
            <SocialIcon href="#" label="Facebook">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none"><path d="M6.39 17.988V9.798h2.74l.41-3.18H6.39V4.577c0-.921.256-1.549 1.577-1.549h1.684V.127A22.547 22.547 0 0 0 7.194 0C4.738 0 3.078 1.474 3.078 4.18v2.438H.33v3.18h2.748v8.19h3.312Z" fill="#37467f"/></svg>
            </SocialIcon>
            <SocialIcon href="#" label="Discord">
              <svg width="22" height="16" viewBox="0 0 22 16" fill="none"><path d="M18.59 1.337A18.09 18.09 0 0 0 14.135 0a12.7 12.7 0 0 0-.576 1.178 16.83 16.83 0 0 0-5.02 0A12.6 12.6 0 0 0 7.964 0 18.05 18.05 0 0 0 3.507 1.34C.505 5.89-.31 10.327.098 14.704A18.22 18.22 0 0 0 5.651 16a13.73 13.73 0 0 0 1.206-1.96 11.83 11.83 0 0 1-1.9-.912c.159-.116.315-.237.466-.361a12.97 12.97 0 0 0 11.154 0c.152.128.308.249.466.361a11.87 11.87 0 0 1-1.904.914A13.64 13.64 0 0 0 16.345 16a18.19 18.19 0 0 0 5.557-1.296c.483-5.028-.815-9.424-3.413-13.367ZM7.352 12.039c-1.155 0-2.105-1.06-2.105-2.36 0-1.3.924-2.365 2.105-2.365 1.18 0 2.124 1.065 2.105 2.365-.02 1.3-.93 2.36-2.105 2.36Zm7.392 0c-1.155 0-2.1-1.06-2.1-2.36 0-1.3.924-2.365 2.1-2.365 1.176 0 2.12 1.065 2.1 2.365-.019 1.3-.928 2.36-2.1 2.36Z" fill="#37467f"/></svg>
            </SocialIcon>
          </div>
        </form>
    </AuthCard>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-[40px] h-[40px] rounded-full border-2 border-[#c8d3e8] flex items-center justify-center hover:border-[#37467f] transition-colors"
    >
      {children}
    </a>
  );
}
