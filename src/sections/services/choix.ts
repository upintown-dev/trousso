import { formule, jours, ordre, prix, services, tailles, type ServiceId } from "../accueil/services";

const cases = [...document.querySelectorAll<HTMLInputElement>("[data-cle]")];
const noms = Object.fromEntries(services.map((s) => [s.id, s.court])) as Record<ServiceId, string>;
const euros = (n: number) => `${n.toLocaleString("fr-BE").replace(/\s/g, "\u00a0")}\u00a0€`;
const ecrire = (selecteur: string, texte: string) =>
  document.querySelectorAll(selecteur).forEach((e) => (e.textContent = texte));

const taille = () => {
  const id = document.querySelector<HTMLInputElement>("[data-taille]:checked")!.value;
  return tailles.find((t) => t.id === id)!;
};

function afficher() {
  const t = taille();
  document
    .querySelectorAll<HTMLElement>("[data-prix]")
    .forEach((p) => (p.textContent = euros(prix[p.dataset.prix as ServiceId][t.id])));

  const liste = ordre.filter((id) => cases.find((c) => c.value === id)!.checked);
  const n = liste.length;
  const quoi = n === ordre.length ? formule.nom : liste.map((id) => noms[id]).join(" + ");
  ecrire("[data-quoi]", `${n ? quoi : "Rien d'ajouté pour l'instant"}, pour ${t.pour}`);
  ecrire("[data-somme]", n ? `dès ${euros(liste.reduce((s, id) => s + prix[id][t.id], 0))}` : "");
  document.querySelectorAll<HTMLElement>("[data-choisis] li").forEach((li) => {
    li.hidden = !liste.some((id) => li.classList.contains(id));
  });
  const nbJours = liste.reduce((s, id) => s + jours[id][t.id], 0);
  ecrire(
    "[data-jours]",
    n
      ? `${nbJours > 1 ? `${nbJours} jours` : "1 jour"} sur place, placés avant votre date de visite`
      : "Ajoutez un service ou plusieurs : le prix de départ s'affiche ici.",
  );
  const demande = new URLSearchParams({ taille: t.id, metiers: liste.join(",") });
  document
    .querySelectorAll<HTMLAnchorElement>("[data-devis]")
    .forEach((a) => (a.href = n ? `/?${demande}#contact` : "/#contact"));
}

cases.forEach((c) => c.addEventListener("change", afficher));
document.querySelectorAll("[data-taille]").forEach((r) => r.addEventListener("change", afficher));
afficher();
