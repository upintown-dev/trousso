import type { APIRoute } from "astro";
import { preview } from "../lib/env";

// A mockup must never be indexed.
export const GET: APIRoute = ({ site }) =>
  new Response(
    preview
      ? "User-agent: *\nDisallow: /\n"
      : `User-agent: *\nAllow: /\nDisallow: /_actions/\nDisallow: /api/\n\nSitemap: ${new URL("/sitemap.xml", site)}\n`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
