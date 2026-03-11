import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import { cookies } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import "./globals.css";
import { cn } from "@/lib/utils";
import { AuthProvider } from "@/components/providers/auth-provider";
import { AUTH_COOKIE_NAME, AUTH_TIMEOUT_MS, DEV_FAKE_USER } from "@/lib/auth";
import type { User } from "@/types/api";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const openSans = Open_Sans({
  subsets: ["latin", "cyrillic", "latin-ext"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "Arcane",
  description: "Arcane - Game Server",
};

const API_URL = process.env.API_URL || "http://localhost:5000";

async function getInitialUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const res = await fetch(`${API_URL}/api/auth/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
    });

    if (!res.ok) return null;
    return await res.json();
  } catch {
    // Dev fallback: return fake user when backend is unavailable
    if (process.env.NODE_ENV === "development") {
      return DEV_FAKE_USER;
    }
    return null;
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();
  const initialUser = await getInitialUser();

  return (
    <html lang={locale} className={cn("font-sans", inter.variable, openSans.variable)}>
      <body
        className="antialiased"
      >
        <NextIntlClientProvider messages={messages}>
          <AuthProvider initialUser={initialUser}>
            {children}
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
