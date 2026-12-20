import { prix, tailles } from "./services";

type Service = keyof typeof prix;
const noms: Record<Service, string> = { vidage: "vidage", nettoyage: "nettoyage complet", jardin: "jardin" };
const places: Record<number, string[]> = { 0: [], 1: ["centre"], 2: ["gauche", "droite"] };

const cases = [...document.querySelectorAll<HTMLInputElement>("[data-cle]")];
const choisis = new Set(cases.filter((c) => c.checked).map((c) => c.dataset.cle as Service));
const recap = document.querySelector<HTMLElement>("[data-recap]")!;
const euros = (n: number) => `${n.toLocaleString("fr-BE").replace(/\s/g, "\u00a0")}\u00a0€`;

const afficher = () => {
  cases.forEach((c) => (c.checked = choisis.has(c.dataset.cle as Service)));
  const id = document.querySelector<HTMLInputElement>("[data-taille]:checked")!.value;
  const taille = tailles.find((t) => t.id === id)!;
  document
    .querySelectorAll<HTMLElement>("[data-prix]")
    .forEach((p) => (p.textContent = euros(prix[p.dataset.prix as Service][taille.id])));

  const liste = (Object.keys(prix) as Service[]).filter((s) => choisis.has(s));
  const phrase = liste.map((s) => noms[s]).join(" + ");
  const somme = euros(liste.reduce((t, s) => t + prix[s][taille.id], 0));
  document
    .querySelectorAll("[data-quoi]")
    .forEach(
      (e) =>
        (e.textContent = liste.length
          ? `${phrase[0].toUpperCase()}${phrase.slice(1)}, pour ${taille.pour}`
          : "Choisissez un service pour voir le prix de départ"),
    );
  document.querySelectorAll("[data-somme]").forEach((e) => (e.textContent = liste.length ? `dès ${somme}` : ""));

  recap.dataset.nombre = String(liste.length);
  recap.querySelectorAll<HTMLElement>("[data-pend]").forEach((p) => {
    const rang = liste.indexOf(p.dataset.pend as Service);
    p.hidden = rang < 0;
    if (rang >= 0 && liste.length < 3) p.dataset.place = places[liste.length][rang];
    if (liste.length === 3) p.dataset.place = p.dataset.origine;
  });
};

cases.forEach((c) =>
  c.addEventListener("change", () => {
    const cle = c.dataset.cle as Service;
    if (c.checked) choisis.add(cle);
    else choisis.delete(cle);
    afficher();
  }),
);
document.querySelectorAll("[data-taille]").forEach((t) => t.addEventListener("change", afficher));
afficher();

const visite = document.querySelector<HTMLInputElement>("[data-visite]")!;
const dateDevis = document.querySelector<HTMLInputElement>('[name="date"]')!;
const limite = document.querySelector<HTMLElement>("[data-limite]")!;
const iso = (d: Date) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const aujourdhui = new Date();
aujourdhui.setHours(12, 0, 0, 0);

const calculer = () => {
  if (!visite.value) return void (limite.textContent = "choisissez une date");
  const d = new Date(`${visite.value}T12:00`);
  for (let jours = 5; jours > 0;) {
    d.setDate(d.getDate() - 1);
    if (d.getDay() % 6) jours--;
  }
  limite.textContent =
    d < aujourdhui
      ? "c'est court, appelez-nous"
      : d.toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" });
};
const defaut = new Date(aujourdhui);
defaut.setDate(defaut.getDate() + 21 + ((6 - defaut.getDay() + 7) % 7));
visite.min = iso(aujourdhui);
visite.value = iso(defaut);
visite.addEventListener("input", () => {
  dateDevis.value = visite.value;
  calculer();
});
calculer();
