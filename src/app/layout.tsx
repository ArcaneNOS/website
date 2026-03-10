import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const openSans = Open_Sans({
  subsets: ["latin", "cyrillic", "latin-ext"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "Arcane",
  description: "Arcane - Game Server",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} className={cn("font-sans", inter.variable, openSans.variable)}>
      <body
        className="antialiased"
      >
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
