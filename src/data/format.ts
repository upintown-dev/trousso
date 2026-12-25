// Belgian phone numbers and opening hours written from site.json, so a value is typed once and shown everywhere.
import type { Facts } from "./facts";

type Locale = "fr" | "nl" | "en";

// Belgian zones with a one-digit prefix: Brussels, Antwerp, Liège, Ghent.
const SHORT_ZONES = ["2", "3", "4", "9"];

function groups(e164: string): { prefix: string; rest: string[] } | null {
  if (!e164.startsWith("+32")) return null;
  const n = e164.slice(3);
  if (n.length === 9 && n.startsWith("4"))
    return { prefix: n.slice(0, 3), rest: [n.slice(3, 5), n.slice(5, 7), n.slice(7)] };
  if (n.length !== 8) return null;
  const short = SHORT_ZONES.includes(n[0]);
  const prefix = short ? n[0] : n.slice(0, 2);
  const tail = n.slice(prefix.length);
  return {
    prefix,
    rest: short
      ? [tail.slice(0, 3), tail.slice(3, 5), tail.slice(5)]
      : [tail.slice(0, 2), tail.slice(2, 4), tail.slice(4)],
  };
}

/** "0470 12 34 56", "02 123 45 67": how Belgians write a number. A foreign number stays international. */
export function nationalPhone(e164: string): string {
  const g = groups(e164);
  return g ? `0${g.prefix} ${g.rest.join(" ")}` : internationalPhone(e164);
}

/** "+32 470 12 34 56". */
export function internationalPhone(e164: string): string {
  const g = groups(e164);
  return g ? `+32 ${g.prefix} ${g.rest.join(" ")}` : e164;
}

const DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
const DAY_NAMES: Record<Locale, string[]> = {
  fr: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
  nl: ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"],
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
};

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function time(value: string, locale: Locale): string {
  const [h, m] = value.split(":").map(Number);
  if (locale === "fr") return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
  if (locale === "nl") return m ? `${h}.${String(m).padStart(2, "0")}` : `${h}`;
  const suffix = h < 12 || h === 24 ? "am" : "pm";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`;
}

function days(list: string[], locale: Locale): string {
  const idx = list.map((d) => DAY_ORDER.indexOf(d as (typeof DAY_ORDER)[number])).sort((a, b) => a - b);
  const names = DAY_NAMES[locale];
  const consecutive = idx.every((d, i) => i === 0 || d === idx[i - 1] + 1);
  if (idx.length === 1) return capital(locale === "fr" ? `le ${names[idx[0]]}` : names[idx[0]]);
  if (consecutive && idx.length > 2) {
    const [a, b] = [names[idx[0]], names[idx[idx.length - 1]]];
    if (locale === "fr") return `Du ${a} au ${b}`;
    if (locale === "nl") return `${capital(a)} tot ${b}`;
    return `${a} to ${b}`;
  }
  const and = { fr: "et", nl: "en", en: "and" }[locale];
  const all = idx.map((d) => names[d]);
  return capital(`${all.slice(0, -1).join(", ")} ${and} ${all[all.length - 1]}`);
}

/** "Du lundi au vendredi, 8 h à 18 h". */
export function hoursLabel(h: Facts["hours"][number], locale: Locale): string {
  const from = time(h.opens, locale);
  const to = time(h.closes, locale);
  if (locale === "fr") return `${days(h.days, locale)}, ${from} à ${to}`;
  if (locale === "nl") return `${days(h.days, locale)}, ${from} tot ${to} uur`;
  return `${days(h.days, locale)}, ${from} to ${to}`;
}
