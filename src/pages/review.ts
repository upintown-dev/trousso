import type { APIRoute } from "astro";
import { site } from "../data/site";

// Short link printed on cards and invoices: /review opens the Google review form.
export const prerender = false;

export const GET: APIRoute = () =>
  new Response(null, { status: 302, headers: { Location: site.googleReviewUrl, "Cache-Control": "no-store" } });
