import type { Locale } from "../data/site";

/** French typography: a non-breaking space before ? ! : ; and inside « », so no sign wraps onto its own line. */
export function frenchSpacing(text: string, locale: Locale = "fr"): string {
  if (locale !== "fr") return text;
  return text
    .replace(/(\S)[  ]?([?!:;])(?=\s|$)/g, (match, before: string, sign: string) =>
      /\d/.test(before) && sign === ":" ? match : `${before} ${sign}`,
    )
    .replace(/« ?/g, "« ")
    .replace(/ ?»/g, " »");
}
