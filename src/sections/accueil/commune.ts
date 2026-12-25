import { suivre } from "./mesure";
import { langueDoc } from "../../i18n/client";

type Lieu = { cp: string; fr: string; nl: string };
// On the Dutch site the Dutch name comes first, then the French one; elsewhere the French name first.
const nlDabord = langueDoc() === "nl";

const normaliser = (v: string) =>
  v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const libelle = (l: Lieu) => `${l.cp} ${nlDabord ? l.nl : l.fr}`;

for (const racine of document.querySelectorAll<HTMLElement>("[data-commune]")) {
  const champ = racine.querySelector<HTMLInputElement>('[role="combobox"]')!;
  const liste = racine.querySelector<HTMLUListElement>('[role="listbox"]')!;
  const note = racine.querySelector<HTMLElement>("[data-hors-zone]")!;
  const lieux = JSON.parse(racine.querySelector("[data-lieux]")!.textContent!) as Lieu[];
  const index = lieux.map((l) => ({ l, mots: [l.cp, normaliser(l.fr), normaliser(l.nl), normaliser(libelle(l))] }));
  let proposes: Lieu[] = [];
  let actif = -1;

  // A postal code matches from its first digit, a name from the start of any of its words, in French or Dutch.
  function chercher(saisie: string): Lieu[] {
    const q = normaliser(saisie);
    if (!q) return [];
    const debut = index.filter((e) => e.mots.some((m) => m.startsWith(q)));
    const mot = index.filter(
      (e) => !debut.includes(e) && e.mots.some((m) => m.split(" ").some((w) => w.startsWith(q))),
    );
    return [...debut, ...mot].slice(0, 6).map((e) => e.l);
  }

  const connus = new Set(
    lieux.flatMap((l) => [l.cp, l.fr, l.nl, `${l.cp} ${l.fr}`, `${l.cp} ${l.nl}`].map(normaliser)),
  );
  const connu = (saisie: string) => !normaliser(saisie) || connus.has(normaliser(saisie));

  function montrer(actifNouveau: number) {
    actif = actifNouveau;
    liste.querySelectorAll("li").forEach((li, i) => li.setAttribute("aria-selected", String(i === actif)));
    const li = liste.children[actif] as HTMLElement | undefined;
    if (li) {
      champ.setAttribute("aria-activedescendant", li.id);
      li.scrollIntoView({ block: "nearest" });
    } else champ.removeAttribute("aria-activedescendant");
  }

  function ouvrir(lieuxTrouves: Lieu[]) {
    proposes = lieuxTrouves;
    liste.replaceChildren(
      ...proposes.map((l, i) => {
        const li = document.createElement("li");
        li.id = `${liste.id}-${i}`;
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", "false");
        const cp = document.createElement("span");
        cp.className = "cp";
        cp.textContent = l.cp;
        const [premier, second] = nlDabord ? (["nl", "fr"] as const) : (["fr", "nl"] as const);
        const nom = document.createElement("span");
        nom.className = "fr";
        nom.lang = premier;
        nom.textContent = ` ${l[premier]}`;
        li.append(cp, nom);
        if (l.nl !== l.fr) {
          const autre = document.createElement("span");
          autre.className = "nl";
          autre.lang = second;
          autre.textContent = ` ${l[second]}`;
          li.append(autre);
        }
        return li;
      }),
    );
    const ouvert = proposes.length > 0;
    liste.hidden = !ouvert;
    champ.setAttribute("aria-expanded", String(ouvert));
    montrer(-1);
  }
  const fermer = () => ouvrir([]);

  function choisir(l: Lieu) {
    champ.value = libelle(l);
    noter(false);
    fermer();
  }

  const noter = (visible: boolean) => {
    note.hidden = !visible;
    if (visible) champ.setAttribute("aria-describedby", note.id);
    else champ.removeAttribute("aria-describedby");
  };

  champ.addEventListener("input", () => {
    noter(false);
    ouvrir(chercher(champ.value));
  });
  champ.addEventListener("keydown", (e) => {
    const ouvert = !liste.hidden;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!ouvert) return ouvrir(chercher(champ.value));
      const n = proposes.length;
      montrer(e.key === "ArrowDown" ? (actif + 1) % n : (actif - 1 + n) % n);
    } else if (e.key === "Enter" && ouvert && actif >= 0) {
      e.preventDefault();
      choisir(proposes[actif]);
    } else if (e.key === "Escape" && ouvert) {
      e.preventDefault();
      fermer();
    }
  });
  // pointerdown keeps the focus in the field, so the list does not close before the click.
  liste.addEventListener("pointerdown", (e) => e.preventDefault());
  liste.addEventListener("click", (e) => {
    const li = (e.target as Element).closest("li");
    if (li) choisir(proposes[[...liste.children].indexOf(li)]);
  });
  champ.addEventListener("blur", () => {
    fermer();
    const dehors = !connu(champ.value);
    noter(dehors);
    // Demand outside the area, by postal code only: the field may hold anything else the visitor typed.
    if (dehors) suivre("hors-zone", { code: champ.value.match(/\b\d{4}\b/)?.[0] ?? "autre" });
  });
}
