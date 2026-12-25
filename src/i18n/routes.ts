// Every page of the site in every enabled language, built from the content that exists.
// One map feeds the pages (getStaticPaths), links, hreflang alternates, the language switcher and the sitemap.
// A page exists in a language only when its content exists in that language: no fallback text, no empty route.

import { getCollection, type CollectionEntry } from "astro:content";
import { defaultLocale, site, t, type Locale } from "../data/site";
import { localePrefix, locales } from "./config";
import { ui } from "./ui";
import { preview } from "../lib/env";
import { cheminServices, slugService, type ServiceId } from "../sections/accueil/services";

export type PageRef =
  | { kind: "home" }
  | { kind: "services" }
  | { kind: "agences" }
  | { kind: "service"; service: string }
  | { kind: "local"; commune: string; service: string }
  | { kind: "blog" }
  | { kind: "post"; post: string }
  | { kind: "contact" }
  | { kind: "legal" }
  | { kind: "privacy" }
  | { kind: "terms" };

export type Alternates = Partial<Record<Locale, string>>;

export interface Route {
  key: string;
  locale: Locale;
  path: string;
  ref: PageRef;
  alternates: Alternates;
}

export type Service = CollectionEntry<"services">;
export type LocalText = CollectionEntry<"local">;
export type Post = CollectionEntry<"posts">;

const keyOf = (ref: PageRef) => Object.values(ref).join(":");

export const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** "fr/debouchage" → ["fr", "debouchage"]. */
const split = (id: string) => id.split("/") as [Locale, string];

export async function servicesIn(locale: Locale): Promise<Service[]> {
  return (await getCollection("services", (s) => split(s.id)[0] === locale)).sort(
    (a, b) => a.data.order - b.data.order,
  );
}

export const serviceId = (s: Service) => split(s.id)[1];

export async function localTextsIn(locale: Locale): Promise<LocalText[]> {
  return getCollection("local", (l) => split(l.id)[0] === locale);
}

export const communeById = (id: string) => site.communes.find((c) => c.id === id);

export const postId = (p: Post) => split(p.id)[1];

/** Published articles in a language, in blog order: forced positions first, then newest first. Drafts in dev and on a mockup only. */
export async function postsIn(locale: Locale): Promise<Post[]> {
  const posts = await getCollection(
    "posts",
    (p) => split(p.id)[0] === locale && (import.meta.env.DEV || preview || !p.data.draft),
  );
  return posts.sort(
    (a, b) =>
      (a.data.position ?? Infinity) - (b.data.position ?? Infinity) || b.data.date.getTime() - a.data.date.getTime(),
  );
}

/** The highlighted article (newest of those marked `featured`, else the first in order) and the rest, in order. */
export function blogOrder(posts: Post[]): { lead: Post | undefined; rest: Post[] } {
  const featured = posts
    .filter((p) => p.data.featured)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())[0];
  const lead = featured ?? posts[0];
  return { lead, rest: posts.filter((p) => p !== lead) };
}

function pathFor(ref: PageRef, locale: Locale, services: Service[], posts: Post[]): string {
  const prefix = localePrefix(locale);
  const slugs = ui[locale].slugs;
  const serviceSlug = (id: string) => services.find((s) => serviceId(s) === id)!.data.urlSlug;
  switch (ref.kind) {
    case "home":
      return prefix || "/";
    case "services":
      return `${prefix}/${slugs.services}`;
    case "agences":
      return `${prefix}/${slugs.agences}`;
    case "service":
      return `${prefix}/${slugs.services}/${serviceSlug(ref.service)}`;
    case "local":
      return `${prefix}/${slugify(t(communeById(ref.commune)!.name, locale))}/${serviceSlug(ref.service)}`;
    case "blog":
      return `${prefix}/${slugs.blog}`;
    case "post":
      return `${prefix}/${slugs.blog}/${posts.find((p) => postId(p) === ref.post)!.data.urlSlug}`;
    case "contact":
      return `${prefix}/contact`;
    case "legal":
      return `${prefix}/${slugs.legal}`;
    case "privacy":
      return `${prefix}/${slugs.privacy}`;
    case "terms":
      return `${prefix}/${slugs.terms}`;
  }
}

let cache: Promise<Route[]> | undefined;

export function routes(): Promise<Route[]> {
  cache ??= build();
  return cache;
}

async function build(): Promise<Route[]> {
  const all: Omit<Route, "alternates">[] = [];
  for (const locale of locales) {
    const services = await servicesIn(locale);
    const posts = await postsIn(locale);
    const ids = new Set(services.map(serviceId));
    if (ui[locale].slugs.services !== cheminServices[locale])
      throw new Error(`slugs.services (${locale}) ≠ cheminServices dans src/sections/accueil/services.ts`);
    // The menus and buttons know each service's URL without reading the collection: both must agree.
    for (const s of services)
      if (s.data.urlSlug !== slugService(serviceId(s) as ServiceId, locale))
        throw new Error(`${s.id} : urlSlug « ${s.data.urlSlug} » ≠ ${slugService(serviceId(s) as ServiceId, locale)}`);
    // A wrong reference in an article stops the build (and its preview), never the live site.
    for (const p of posts) {
      if (p.data.service && !ids.has(p.data.service))
        throw new Error(`Article ${p.id} : le service « ${p.data.service} » n'existe pas`);
      const unknown = p.data.communes.filter((c) => !communeById(c));
      if (unknown.length) throw new Error(`Article ${p.id} : commune(s) inconnue(s) ${unknown.join(", ")}`);
    }
    const refs: PageRef[] = [
      { kind: "home" },
      { kind: "services" },
      { kind: "agences" },
      ...services.map((s): PageRef => ({ kind: "service", service: serviceId(s) })),
      ...(await localTextsIn(locale))
        .filter((l) => communeById(l.data.commune) && ids.has(l.data.service))
        .map((l): PageRef => ({ kind: "local", commune: l.data.commune, service: l.data.service })),
      // No article, no blog page in that language.
      ...(posts.length
        ? [{ kind: "blog" } as PageRef, ...posts.map((p): PageRef => ({ kind: "post", post: postId(p) }))]
        : []),
      { kind: "contact" },
      { kind: "legal" },
      { kind: "privacy" },
      { kind: "terms" },
    ];
    for (const ref of refs) all.push({ key: keyOf(ref), locale, path: pathFor(ref, locale, services, posts), ref });
  }
  const paths = new Set<string>();
  for (const r of all) {
    if (paths.has(r.path)) throw new Error(`Two pages share the URL ${r.path}`);
    paths.add(r.path);
  }
  return all.map((r) => ({
    ...r,
    alternates: Object.fromEntries(all.filter((o) => o.key === r.key).map((o) => [o.locale, o.path])),
  }));
}

export async function routeFor(ref: PageRef, locale: Locale): Promise<Route | undefined> {
  return (await routes()).find((r) => r.key === keyOf(ref) && r.locale === locale);
}

/** Path of a page in a language, or that language's home when the page does not exist there. */
export async function href(ref: PageRef, locale: Locale): Promise<string> {
  return (await routeFor(ref, locale))?.path ?? (localePrefix(locale) || "/");
}

export const homePath = (locale: Locale) => localePrefix(locale) || "/";

export { defaultLocale };
