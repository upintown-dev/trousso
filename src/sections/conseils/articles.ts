import type { Post } from "../../i18n/routes";
import { services, type ServiceId } from "../accueil/services";
import { couleur } from "../services/visuels";

export const minutes = (p: Post) => Math.max(2, Math.round((p.body ?? "").split(/\s+/).length / 200));

export const jour = (d: Date) => d.toLocaleDateString("fr-BE", { day: "numeric", month: "long", year: "numeric" });

export function serviceDe(p: Post) {
  const s = services.find((x) => x.id === p.data.service);
  return s ? { ...s, couleur: couleur[s.id as ServiceId] } : undefined;
}
