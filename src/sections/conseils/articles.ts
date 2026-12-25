import type { Locale } from "../../data/site";
import type { Post } from "../../i18n/routes";
import { dateLongue, textes } from "../../i18n/langue";
import { servicesDe, type ServiceId } from "../accueil/services";
import { couleur } from "../services/visuels";

export const minutes = (p: Post) => Math.max(2, Math.round((p.body ?? "").split(/\s+/).length / 200));

export const jour = dateLongue;

/** "5 min de lecture". */
export const lecture = (n: number, l: Locale) =>
  textes({ fr: `${n} min de lecture`, nl: `${n} min leestijd`, en: `${n} min read` })[l];

export function serviceDe(p: Post, l: Locale) {
  const s = servicesDe(l).find((x) => x.id === p.data.service);
  return s ? { ...s, couleur: couleur[s.id as ServiceId] } : undefined;
}
