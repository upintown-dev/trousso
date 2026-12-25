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

// The date section exists on the home page only.
const visite = document.querySelector<HTMLInputElement>("[data-visite]");
const dateDevis = document.querySelector<HTMLInputElement>('[name="date"]');
if (visite && dateDevis) dates(visite, dateDevis);

function dates(visite: HTMLInputElement, dateDevis: HTMLInputElement) {
  const iso = (d: Date) =>
    [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  const long = (d: Date) => d.toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" });
  const aujourdhui = new Date();
  aujourdhui.setHours(12, 0, 0, 0);

  // Ready the working day before the visitor's date.
  const veille = (d: Date) => {
    const r = new Date(d);
    do r.setDate(r.getDate() - 1);
    while (r.getDay() % 6 === 0);
    return r;
  };

  function repondre() {
    if (!visite.value) return;
    const pret = veille(new Date(`${visite.value}T12:00`));
    const delai = (pret.getTime() - aujourdhui.getTime()) / 86_400_000;
    const proche = delai < 3;
    ecrire(
      "[data-reponse-avant]",
      proche ? "C'est très proche\u00a0: appelez-nous plutôt." : "Tout est prêt la veille",
    );
    ecrire("[data-reponse-date]", proche ? "" : long(pret));
    ecrire("[data-reponse-apres]", proche ? "" : "rapport photo compris");
  }

  const defaut = new Date(aujourdhui);
  defaut.setDate(defaut.getDate() + 21 + ((6 - defaut.getDay() + 7) % 7));
  visite.dataset.min = iso(aujourdhui);
  visite.value = iso(defaut);
  visite.dispatchEvent(new Event("change"));
  const reporter = () => {
    dateDevis.value = visite.value;
    dateDevis.dispatchEvent(new Event("change"));
  };
  // The form's date stays empty until the visitor picks one or asks for a quote for the date shown.
  visite.addEventListener("input", () => {
    if (!visite.value) return;
    reporter();
    repondre();
  });
  document.querySelector("[data-avec-date]")?.addEventListener("click", reporter);
  repondre();
}

// A request prepared on /services arrives as ?metiers=… and fills the form.
const demande = new URLSearchParams(location.search);
const metiersDemandes = demande.get("metiers")?.split(",");
if (metiersDemandes) cases.forEach((c) => (c.checked = metiersDemandes.includes(c.dataset.cle!)));
afficher();
