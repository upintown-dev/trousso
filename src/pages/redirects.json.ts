import type { APIRoute } from "astro";
import { redirects } from "../data/redirects";

// The 404 page is built ahead so its images are too: server.mjs reads this map and answers the old URLs with a 301.
export const prerender = true;

export const GET: APIRoute = () => Response.json(redirects);
