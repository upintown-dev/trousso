import { PUBLIC_PREVIEW, PUBLIC_UMAMI_SRC, PUBLIC_UMAMI_WEBSITE_ID } from "astro:env/client";

/** Mockup link: noindex everywhere, robots.txt blocks crawlers, a "Maquette" banner on every page. */
export const preview = PUBLIC_PREVIEW;

/** Cookieless Umami, loaded only when both values are set. */
export const umami =
  PUBLIC_UMAMI_SRC && PUBLIC_UMAMI_WEBSITE_ID ? { src: PUBLIC_UMAMI_SRC, websiteId: PUBLIC_UMAMI_WEBSITE_ID } : null;
