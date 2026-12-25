// The language of a page, read from its URL, and the helpers every Trousso component uses with it.
import type { Locale } from "../data/site";
import { localeFromPath } from "./config";
import { prefixe } from "./textes";

export { dateLongue, euros, textes } from "./textes";

export const langue = (url: URL): Locale => localeFromPath(url.pathname);

/**
 * The home page and its anchors in a language: accueil("nl", "#contact") is "/nl#contact",
 * accueil("fr", "?metiers=x#contact") is "/?metiers=x#contact". Other pages come from the routes map (href).
 */
export const accueil = (l: Locale, suite = "") => (prefixe(l) ? `${prefixe(l)}${suite}` : `/${suite}`);
