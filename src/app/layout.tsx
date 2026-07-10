import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Inter, Open_Sans, Tomorrow } from "next/font/google";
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

const wikiDisplay = Tomorrow({
  subsets: ["latin"],
  variable: "--font-wiki-display",
  weight: ["500", "600", "700"],
});

const wikiBody = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  variable: "--font-wiki-body",
  weight: ["400", "500", "600", "700"],
});

const wikiMono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-wiki-mono",
  weight: ["500", "600"],
});

const siteUrl = "https://arcanegn.com";
const siteTitle = "Arcane - NosTale Private Server";
const siteDescription = "Arcane is a fresh NosTale private server with faster early progression, fair shop packs, daily rewards, arena ranks, raids, and live account tools.";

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
    "fresh NosTale private server",
    "fair NosTale private server",
    "NosTale raids",
    "NosTale PvP",
    "NosTale specialist progression",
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
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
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
    <html lang={locale} className={cn("font-sans", inter.variable, openSans.variable, wikiDisplay.variable, wikiBody.variable, wikiMono.variable)}>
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
