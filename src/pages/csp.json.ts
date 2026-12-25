import type { APIRoute } from "astro";
import { preview, umami } from "../lib/env";

// The outside origins the pages load, known at build: server.mjs reads this file to write its Content-Security-Policy.
// Coolify gives the Umami values to the build, not always to the running container.
export const prerender = true;

export const GET: APIRoute = () => Response.json({ umami: umami && !preview ? new URL(umami.src).origin : null });
