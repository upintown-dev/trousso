import { jours, ordre, type ServiceId, type Taille } from "./services";

const ouvrable = (d: Date) => d.getDay() % 6 !== 0;

export const veille = (d: Date) => {
  const r = new Date(d);
  do r.setDate(r.getDate() - 1);
  while (!ouvrable(r));
  return r;
};

export const court = (d: Date) => d.toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short" });
export const long = (d: Date) => d.toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" });

const jourSeul = (d: Date) => d.toLocaleDateString("fr-BE", { weekday: "short", day: "numeric" });

// "mar. 12 et mer. 13 janv." rather than repeating the month when both days share it.
export const periode = (j: Date[]) => {
  if (j.length === 1) return court(j[0]);
  const [debut, fin] = [j[0], j.at(-1)!];
  const lien = j.length === 2 ? "et" : "au";
  if (debut.getMonth() !== fin.getMonth()) return `${court(debut)} ${lien} ${court(fin)}`;
  return `${jourSeul(debut)} ${lien} ${court(fin)}`;
};

// Planned backwards from the visit: the last step ends on the working day before it, the keys come the day before the first.
export function aRebours(visite: Date, taille: Taille) {
  const etapes: { id: ServiceId; jours: Date[] }[] = [];
  let d = veille(visite);
  for (const id of [...ordre].reverse()) {
    const j: Date[] = [];
    for (let n = jours[id][taille]; n > 0; n--) {
      j.unshift(d);
      d = veille(d);
    }
    etapes.unshift({ id, jours: j });
  }
  return { acces: d, etapes, visite };
}
