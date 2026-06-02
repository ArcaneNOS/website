import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import "./globals.css";
import { cn } from "@/lib/utils";
import { AuthProvider } from "@/components/providers/auth-provider";
import { SWRProvider } from "@/components/providers/swr-provider";
import { getServerUser } from "@/lib/server-auth";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const openSans = Open_Sans({
  subsets: ["latin", "cyrillic", "latin-ext"],
  variable: "--font-open-sans",
});

const siteUrl = "https://arcanegn.com";
const siteTitle = "Arcane - NosTale Private Server";
const siteDescription = "Arcane is a NosTale private server with classic MMORPG progression, raids, PvP, custom systems, daily rewards and an active community.";
const sitePreviewImage = "/assets/elitepvpers-nostale/01-arcane-nostale-hero.png";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Arcane",
  title: {
    default: siteTitle,
    template: "%s | Arcane",
  },
  description: siteDescription,
  keywords: [
    "NosTale private server",
    "NosTale server",
    "NosTale MMORPG",
    "ArcaneGN",
    "Arcane NosTale",
    "NosTale raids",
    "NosTale PvP",
    "free NosTale server",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Arcane",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: sitePreviewImage,
        width: 1200,
        height: 1500,
        alt: "Arcane NosTale private server",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [sitePreviewImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();
  const initialUser = await getServerUser();

  return (
    <html lang={locale} className={cn("font-sans", inter.variable, openSans.variable)}>
      <body
        className="antialiased"
      >
        <NextIntlClientProvider messages={messages}>
          <AuthProvider initialUser={initialUser}>
            <SWRProvider>
              {children}
            </SWRProvider>
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
