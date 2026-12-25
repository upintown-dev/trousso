// Production server: Astro's Node handler plus caching and security headers.
import http from "node:http";

// Use the standalone handler (pages and static files) without letting it start its own server.
process.env.ASTRO_NODE_AUTOSTART = "disabled";
const { handler } = await import("./dist/server/entry.mjs");
const { readFile } = await import("node:fs/promises");

// Old URLs of the client's previous site (src/data/redirects.ts), written to this file by the build.
const redirects = JSON.parse(await readFile(new URL("./dist/client/redirects.json", import.meta.url), "utf8"));

const HOST = process.env.HOST ?? "0.0.0.0";
const PORT = Number(process.env.PORT ?? 4321);

const YEAR = "public, max-age=31536000, immutable";

// What a page may load: only this site's own files, plus Umami when it is set up. Astro writes small inline scripts and
// styles (and components set style attributes), hence 'unsafe-inline'; no other site can run code, frame a page or
// receive a form. The Umami origin comes from the build (dist/client/csp.json). blob: and data: cover the previews of the photos chosen in the quote form.
const built = JSON.parse(await readFile(new URL("./dist/client/csp.json", import.meta.url), "utf8"));
const umami = built.umami ? ` ${built.umami}` : "";
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${umami}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${umami}`,
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

function cacheControl(path) {
  if (path.startsWith("/_astro/")) return YEAR; // hashed file names, safe forever
  if (/\.(ico|png|svg|webp|jpg|avif|woff2)$/.test(path)) return "public, max-age=604800";
  return undefined; // HTML: revalidate
}

http
  .createServer((req, res) => {
    const path = (req.url ?? "/").split("?")[0];
    const target = redirects[path.replace(/(.)\/$/, "$1")];
    if (target) {
      res.writeHead(301, { Location: target });
      res.end();
      return;
    }
    const cache = cacheControl(path);
    if (cache) res.setHeader("Cache-Control", cache);
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Content-Security-Policy", CSP);
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()");
    handler(req, res);
  })
  .listen(PORT, HOST, () => console.log(`Listening on http://${HOST}:${PORT}`));

// Coolify stops containers with SIGTERM: exit at once instead of waiting for the kill timeout.
for (const signal of ["SIGTERM", "SIGINT"]) process.on(signal, () => process.exit(0));
