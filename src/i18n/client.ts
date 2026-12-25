// In a browser script: the language of the page, read from <html lang>, and its date format.
import type { Locale } from "../data/site";
import { intl } from "./textes";

export const langueDoc = (): Locale => {
  const code = document.documentElement.lang.slice(0, 2);
  return code === "nl" || code === "en" ? code : "fr";
};

export const intlDoc = () => intl[langueDoc()];
