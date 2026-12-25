// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";
import { loadEnv } from "vite";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

// SITE_URL: public address of this build (canonical URLs, sitemap, hreflang, e-mail links).
// The mockup address for a preview build, the client's domain in production.
const SITE_URL = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "").SITE_URL || "https://www.example.com";

export default defineConfig({
  devToolbar: { enabled: false },
  site: SITE_URL,
  // Clean URLs without a trailing slash: /contact, /services/debouchage.
  trailingSlash: "never",
  build: { format: "directory" },
  // One quality per format for every image of the site (tested side by side at 1:1: no visible loss).
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
      config: { avif: { quality: 55 }, webp: { quality: 72 } },
    },
  },

  // Pages are static; only the contact pages, /review, /api/health and the 404 run on the Node server.
  // server.mjs wraps the handler to add caching and security headers.
  // The quote form sends up to 8 photos of at most 3 MB each (shrunk in the browser first): 25 MB covers them.
  adapter: node({ mode: "standalone", bodySizeLimit: 25 * 1024 * 1024 }),
  // Behind Coolify's proxy, lets Astro trust the forwarded host so the form's origin check sees the real site.
  security: {
    allowedDomains: [{ hostname: new URL(SITE_URL).hostname, protocol: "https" }],
  },

  fonts: [
    {
      provider: fontProviders.local(),
      name: "Paloma",
      cssVariable: "--font-brand",
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          { src: ["./src/assets/fonts/PPPaloma-Regular.woff2"], weight: 400, style: "normal" },
          { src: ["./src/assets/fonts/PPPaloma-Medium.woff2"], weight: 500, style: "normal" },
          { src: ["./src/assets/fonts/PPPaloma-Heavy.woff2"], weight: 800, style: "normal" },
        ],
      },
    },
  ],

  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: "server", access: "secret" }),
      // Sender on a domain verified in Resend, e.g. "Trousso <devis@trousso.be>".
      CONTACT_FROM_EMAIL: envField.string({ context: "server", access: "secret" }),
      // The business inbox that receives the requests.
      CONTACT_TO_EMAIL: envField.string({ context: "server", access: "secret" }),
      // Read at build time: the pages are static.
      PUBLIC_PREVIEW: envField.boolean({ context: "client", access: "public", default: false }),
      PUBLIC_UMAMI_SRC: envField.string({ context: "client", access: "public", optional: true, url: true }),
      PUBLIC_UMAMI_WEBSITE_ID: envField.string({ context: "client", access: "public", optional: true }),
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
