import type { APIRoute } from "astro";
import { defaultLocale } from "../data/site";
import { localeMeta, locales } from "../i18n/config";
import { routes } from "../i18n/routes";
import { preview } from "../lib/env";

// The legal pages stay out of search engines until a lawyer has read them (LegalLayout sets noindex too).
const enRelecture = ["legal", "privacy", "terms"];
// /contact redirects to the quote form on the home page (src/data/redirects.ts).
const ailleurs = ["contact"];

// Every indexable page with its translations as hreflang alternates (and x-default), from the routes map.
export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const entries = preview
    ? []
    : (await routes())
        .filter((route) => !enRelecture.includes(route.ref.kind) && !ailleurs.includes(route.ref.kind))
        .map((route) => {
          const translated = locales.filter((l) => route.alternates[l]);
          const links =
            translated.length > 1
              ? [
                  ...translated.map(
                    (l) =>
                      `    <xhtml:link rel="alternate" hreflang="${localeMeta[l].htmlLang}" href="${url(route.alternates[l]!)}"/>`,
                  ),
                  ...(route.alternates[defaultLocale]
                    ? [
                        `    <xhtml:link rel="alternate" hreflang="x-default" href="${url(route.alternates[defaultLocale]!)}"/>`,
                      ]
                    : []),
                ]
              : [];
          return [`  <url>`, `    <loc>${url(route.path)}</loc>`, ...links, `  </url>`].join("\n");
        });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
