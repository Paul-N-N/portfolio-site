import { defineConfig } from "astro/config";

// Static site served by Caddy on oracle-ashburn behind Cloudflare Tunnel.
export default defineConfig({
  site: "https://pythonpaul.net",
  trailingSlash: "ignore",
});
