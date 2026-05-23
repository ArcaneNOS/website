import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
  // Incremental cache, tag cache, and queue can be added here if/when the app
  // adopts ISR or on-demand revalidation. Defaults are fine for this app, which
  // uses dynamic API proxy routes and cookie-based auth.
});
