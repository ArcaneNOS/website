import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Inter, Open_Sans, Tomorrow } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import "./globals.css";
import { cn } from "@/lib/utils";
import { AuthProvider } from "@/features/auth/auth-provider";
import { SWRProvider } from "@/components/providers/swr-provider";
import { getServerUser } from "@/features/auth/server-auth";
import { DISCORD_INVITE_URL, INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/social-links";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE,
  absoluteUrl,
} from "@/lib/seo";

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

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/assets/main-logo.webp"),
      },
      sameAs: [DISCORD_INVITE_URL, YOUTUBE_URL, INSTAGRAM_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "VideoGame",
      "@id": `${SITE_URL}/#game`,
      name: "Arcane",
      url: SITE_URL,
      description: DEFAULT_DESCRIPTION,
      image: absoluteUrl(SOCIAL_IMAGE),
      genre: ["MMORPG", "Fantasy"],
      gamePlatform: "PC game",
      operatingSystem: "Windows",
      isAccessibleForFree: true,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Arcane",
  },
  description: DEFAULT_DESCRIPTION,
  category: "games",
  creator: SITE_NAME,
  publisher: SITE_NAME,
  authors: [{ name: "Arcane Team", url: SITE_URL }],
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
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: absoluteUrl(SOCIAL_IMAGE),
        width: 1920,
        height: 1080,
        alt: "Arcane NosTale private server",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [absoluteUrl(SOCIAL_IMAGE)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </head>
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
