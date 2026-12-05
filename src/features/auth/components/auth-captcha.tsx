"use client";

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useTranslations } from "next-intl";
import { type Ref, useRef, useState } from "react";

export function useCaptcha() {
  const ref = useRef<TurnstileInstance>(null);
  const [token, setToken] = useState<string | null>(null);

  function reset() {
    setToken(null);
    ref.current?.reset();
  }

  return { ref, token, setToken, reset };
}

export function AuthCaptcha({ siteKey, ref, onTokenChange }: {
  siteKey?: string;
  ref: Ref<TurnstileInstance>;
  onTokenChange: (token: string | null) => void;
}) {
  const t = useTranslations("auth");
  return (
    <div className="mb-4">
      {siteKey ? (
        <Turnstile
          ref={ref}
          siteKey={siteKey}
          onSuccess={onTokenChange}
          onExpire={() => onTokenChange(null)}
          onError={() => onTokenChange(null)}
          options={{ theme: "light", size: "normal" }}
        />
      ) : (
        <p role="status">{t("verificationUnavailable")}</p>
      )}
    </div>
  );
}
