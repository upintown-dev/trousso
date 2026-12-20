// Images of the site, through astro:assets. Leave a value undefined to drop the image (the layout adapts).
// Never present an illustration as the client's own work or team.
import type { ImageMetadata } from "astro";
import type { Localized } from "./site";

export const media: {
  /** Header logo, shown at 2.5rem high. Without it the header sets the business name. */
  logo?: ImageMetadata;
  hero?: { src: ImageMetadata; alt: Localized };
} = {};
