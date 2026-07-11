import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactCompiler: true,
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
    ];
  },
  // Required by the OpenNext Cloudflare adapter. Set explicitly because the
  // production build runs `next build --webpack` separately (Turbopack's server
  // chunk loading is not compatible with the Workers runtime) followed by
  // `opennextjs-cloudflare build --skipBuild`, so OpenNext can't inject it.
  output: "standalone",
};

export default withNextIntl(nextConfig);

// Enable Cloudflare bindings (env vars, etc.) during `next dev`.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
