import { aRebours, long, periode } from "./planning";
import { formule, horsTva, ordre, prix, services, tailles, type ServiceId } from "./services";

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
const iso = (d: Date) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const aujourdhui = new Date();
aujourdhui.setHours(12, 0, 0, 0);

function planifier() {
  if (!visite.value) return;
  const plan = aRebours(new Date(`${visite.value}T12:00`), taille().id);
  ecrire('[data-quand="acces"]', periode([plan.acces]));
  plan.etapes.forEach((e) => {
    ecrire(`[data-quand="${e.id}"]`, periode(e.jours));
    ecrire(`[data-duree="${e.id}"]`, e.jours.length > 1 ? `${e.jours.length} jours` : "");
    document.querySelector<HTMLElement>(`[data-etape="${e.id}"]`)?.style.setProperty("--jours", String(e.jours.length));
  });
  ecrire('[data-quand="visite"]', periode([plan.visite]));
  ecrire("[data-long=acces]", plan.acces < aujourdhui ? "trop tôt : appelez-nous" : long(plan.acces));
  ecrire("[data-taille-texte]", taille().pour);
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
