import { aRebours, long, periode } from "./planning";
import { remise } from "../../data/tarifs";
import { formule, ordre, services, type ServiceId } from "./services";

const noms = Object.fromEntries(services.map((s) => [s.id, s.court])) as Record<ServiceId, string>;
const cases = [...document.querySelectorAll<HTMLInputElement>("[data-cle]")];
const ecrire = (selecteur: string, texte: string) =>
  document.querySelectorAll(selecteur).forEach((e) => (e.textContent = texte));

const afficher = () => {
  const liste = ordre.filter((s) => cases.find((c) => c.dataset.cle === s)?.checked);
  const quoi = liste.length === ordre.length ? formule.nom : liste.map((s) => noms[s]).join(" + ");
  ecrire("[data-quoi]", liste.length ? quoi : "Choisissez au moins un service");
  const avecRemise = liste.length >= remise.desServices;
  ecrire("[data-somme]", avecRemise ? `${Math.round(remise.taux * 100)}\u00a0% de remise` : "");
};

cases.forEach((c) => c.addEventListener("change", afficher));

const visite = document.querySelector<HTMLInputElement>("[data-visite]")!;
const dateDevis = document.querySelector<HTMLInputElement>('[name="date"]')!;
const iso = (d: Date) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const aujourdhui = new Date();
aujourdhui.setHours(12, 0, 0, 0);

function planifier() {
  if (!visite.value) return;
  const plan = aRebours(new Date(`${visite.value}T12:00`));
  ecrire('[data-quand="acces"]', periode([plan.acces]));
  plan.etapes.forEach((e) => {
    ecrire(`[data-quand="${e.id}"]`, periode(e.jours));
    ecrire(`[data-duree="${e.id}"]`, e.jours.length > 1 ? `${e.jours.length} jours` : "");
    document.querySelector<HTMLElement>(`[data-etape="${e.id}"]`)?.style.setProperty("--jours", String(e.jours.length));
  });
  ecrire('[data-quand="visite"]', periode([plan.visite]));
  ecrire("[data-long=acces]", plan.acces < aujourdhui ? "trop tôt : appelez-nous" : long(plan.acces));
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
// A request prepared on /services arrives as ?metiers=… and fills the form.
const demande = new URLSearchParams(location.search);
const metiersDemandes = demande.get("metiers")?.split(",");
if (metiersDemandes) cases.forEach((c) => (c.checked = metiersDemandes.includes(c.dataset.cle!)));
afficher();
planifier();
