import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/account-settings",
          "/buy-coins",
          "/daily-rewards",
          "/invoices",
          "/login",
          "/referrals",
          "/register",
          "/shop$",
          "/shop/",
          "/wheel",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
