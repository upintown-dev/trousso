import { formule, horsTva, jours, ordre, prix, services, tailles, type ServiceId } from "./services";

const noms = Object.fromEntries(services.map((s) => [s.id, s.court])) as Record<ServiceId, string>;
const cases = [...document.querySelectorAll<HTMLInputElement>("[data-cle]")];
const interrupteurs = [...document.querySelectorAll<HTMLInputElement>("[data-pro]")];
let pro = false;
const euros = (n: number) => `${n.toLocaleString("fr-BE").replace(/\s/g, "\u00a0")}\u00a0€`;
const ecrire = (selecteur: string, texte: string) =>
  document.querySelectorAll(selecteur).forEach((e) => (e.textContent = texte));

const taille = () => {
  const id = document.querySelector<HTMLInputElement>("[data-taille]:checked")!.value;
  return tailles.find((t) => t.id === id)!;
};
const montant = (s: ServiceId) => {
  const n = prix[s][taille().id];
  return pro ? horsTva(n) : n;
};
const somme = (liste: ServiceId[]) => euros(liste.reduce((t, s) => t + montant(s), 0));

const afficher = () => {
  interrupteurs.forEach((i) => (i.checked = pro));
  document
    .querySelectorAll<HTMLElement>("[data-prix]")
    .forEach((p) => (p.textContent = euros(montant(p.dataset.prix as ServiceId))));
  ecrire("[data-offre-quoi]", `${formule.nom}, pour ${taille().pour}`);
  ecrire("[data-offre-somme]", `dès ${somme(ordre)}`);

  const liste = ordre.filter((s) => cases.find((c) => c.dataset.cle === s)?.checked);
  const quoi = liste.length === ordre.length ? formule.nom : liste.map((s) => noms[s]).join(" + ");
  ecrire("[data-quoi]", liste.length ? `${quoi}, pour ${taille().pour}` : "Choisissez au moins un service");
  ecrire("[data-somme]", liste.length ? `dès ${somme(liste)}` : "");
  document
    .querySelectorAll("[data-tva]")
    .forEach((e) => (e.textContent = e.closest("form") && !liste.length ? "" : pro ? "hors TVA" : "TVA comprise"));
  planifier();
};

cases.forEach((c) => c.addEventListener("change", afficher));
interrupteurs.forEach((i) =>
  i.addEventListener("change", () => {
    pro = i.checked;
    afficher();
  }),
);
document.querySelectorAll<HTMLAnchorElement>("[data-pour]").forEach((a) =>
  a.addEventListener("click", () => {
    pro = a.dataset.pour === "pro";
    afficher();
  }),
);
document.querySelectorAll("[data-taille]").forEach((t) => t.addEventListener("change", afficher));

const visite = document.querySelector<HTMLInputElement>("[data-visite]")!;
const dateDevis = document.querySelector<HTMLInputElement>('[name="date"]')!;
const frise = document.querySelector<HTMLElement>("[data-frise]")!;
const iso = (d: Date) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const ouvrable = (d: Date) => d.getDay() % 6 !== 0;
const veille = (d: Date) => {
  const r = new Date(d);
  do r.setDate(r.getDate() - 1);
  while (!ouvrable(r));
  return r;
};
const jour = (d: Date) => d.toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short" });
const aujourdhui = new Date();
aujourdhui.setHours(12, 0, 0, 0);

const placer = (selecteur: string, debut: number, duree: number, quand: string) => {
  const li = frise.querySelector<HTMLElement>(selecteur)!;
  li.style.setProperty("--debut", String(debut));
  li.style.setProperty("--duree", String(duree));
  const sr = li.querySelector("[data-quand]");
  if (sr) sr.textContent = quand;
};

// Planned backwards from the visit: the last step ends on the working day before it.
function planifier() {
  if (!visite.value) return;
  const visiteLe = new Date(`${visite.value}T12:00`);
  const etapes: { s: ServiceId; jours: Date[] }[] = [];
  let d = veille(visiteLe);
  for (const s of [...ordre].reverse()) {
    const j: Date[] = [];
    for (let n = jours[s][taille().id]; n > 0; n--) {
      j.unshift(d);
      d = veille(d);
    }
    etapes.unshift({ s, jours: j });
  }
  const dates = [d, ...etapes.flatMap((e) => e.jours), visiteLe];
  frise.style.setProperty("--n", String(dates.length));
  frise.querySelector("[data-jours]")!.replaceChildren(
    ...dates.map((x, i) => {
      const t = document.createElement("span");
      t.style.setProperty("--debut", String(i + 1));
      t.textContent = i === 0 ? `Jour 0 · ${jour(x)}` : jour(x);
      return t;
    }),
  );
  let debut = 2;
  for (const e of etapes) {
    const fin = e.jours.at(-1)!;
    placer(
      `[data-etape=${e.s}]`,
      debut,
      e.jours.length,
      e.jours.length > 1 ? `${jour(e.jours[0])} au ${jour(fin)}` : jour(fin),
    );
    debut += e.jours.length;
  }
  placer("[data-etape=visite]", debut, 1, jour(visiteLe));
  ecrire(
    "[data-limite]",
    d < aujourdhui
      ? "c'est court, appelez-nous"
      : d.toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" }),
  );
}

const defaut = new Date(aujourdhui);
defaut.setDate(defaut.getDate() + 21 + ((6 - defaut.getDay() + 7) % 7));
visite.dataset.min = iso(aujourdhui);
visite.value = iso(defaut);
visite.dispatchEvent(new Event("change"));
// The form's date stays empty until the visitor picks one, here or in the form.
visite.addEventListener("input", () => {
  if (!visite.value) return;
  dateDevis.value = visite.value;
  dateDevis.dispatchEvent(new Event("change"));
  planifier();
});
afficher();
