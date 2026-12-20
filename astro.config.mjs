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

  // Pages are static; only the contact pages, /review, /api/health and the 404 run on the Node server.
  // server.mjs wraps the handler to add caching and security headers.
  adapter: node({ mode: "standalone", bodySizeLimit: 64 * 1024 }),
  // Behind Coolify's proxy, lets Astro trust the forwarded host so the form's origin check sees the real site.
  security: {
    allowedDomains: [{ hostname: new URL(SITE_URL).hostname, protocol: "https" }],
  },

  // Self-hosted font, served from /_astro. Dépannage base: Archivo (width and weight axes, Latin subset).
  // A client brand replaces the file and the name, and sets --display-stretch in src/styles/tokens.css.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Archivo",
      cssVariable: "--font-brand",
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          { src: ["./src/assets/fonts/archivo.woff2"], weight: "100 900", stretch: "62% 125%", style: "normal" },
        ],
      },
    },
  ],

  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: "server", access: "secret" }),
      // Sender on a domain verified in Resend, e.g. "Exemple Plomberie <site@exemple.be>".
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
