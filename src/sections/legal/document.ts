// Reads a legal text written in the lawyer's Markdown (articles, numbered points, lists, an annex form)
// so the page renders it as written, without retyping it.
export type Bloc =
  | { type: "texte"; texte: string }
  | { type: "point"; numero: string; texte: string }
  | { type: "liste"; ordonnee: boolean; items: string[] }
  | { type: "formulaire"; champs: string[] };

export interface Section {
  id: string;
  numero?: number;
  titre: string;
  blocs: Bloc[];
}

export function lire(source: string) {
  const [, entete, corps] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
  const meta = Object.fromEntries(
    entete.split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]),
  );
  const sections: Section[] = [];
  let courante: Section | undefined;
  let liste: Extract<Bloc, { type: "liste" }> | undefined;
  let formulaire: Extract<Bloc, { type: "formulaire" }> | undefined;

  for (const brute of corps.split("\n")) {
    const ligne = brute.replace(/\s*\{\.[a-z]+\}\s*$/, "").trim();
    if (formulaire) {
      if (ligne === ":::") formulaire = undefined;
      else if (ligne) formulaire.champs.push(ligne);
      continue;
    }
    const titre = ligne.match(/^## (?:(?:Article |Artikel )?(\d+)\. )?(.+)$/);
    if (titre) {
      const numero = titre[1] ? Number(titre[1]) : undefined;
      courante = { id: numero ? `article-${numero}` : "annexe", numero, titre: titre[2], blocs: [] };
      sections.push(courante);
      liste = undefined;
      continue;
    }
    if (!courante || !ligne) {
      liste = undefined;
      continue;
    }
    if (ligne === "::: form") {
      formulaire = { type: "formulaire", champs: [] };
      courante.blocs.push(formulaire);
      continue;
    }
    const item = ligne.match(/^(?:(\d+)\.|-) (.+)$/);
    if (item && !/^\d+\.\d+\./.test(ligne)) {
      const ordonnee = Boolean(item[1]);
      if (!liste || liste.ordonnee !== ordonnee) {
        liste = { type: "liste", ordonnee, items: [] };
        courante.blocs.push(liste);
      }
      liste.items.push(item[2]);
      continue;
    }
    liste = undefined;
    const point = ligne.match(/^(\d+\.\d+)\. (.+)$/);
    courante.blocs.push(point ? { type: "point", numero: point[1], texte: point[2] } : { type: "texte", texte: ligne });
  }
  return { meta, sections };
}
