import { defineNitroConfig } from "nitro/config";

export default defineNitroConfig({
  // Keep Cloudflare builds reproducible instead of resolving "latest" to a future UTC date.
  compatibilityDate: "2026-07-17",
});
