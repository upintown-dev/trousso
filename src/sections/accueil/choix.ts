import { formule, horsTva, jours, ordre, prix, services, tailles, type ServiceId } from "./services";

const noms = Object.fromEntries(services.map((s) => [s.id, s.nom.toLowerCase()])) as Record<ServiceId, string>;

const cases = [...document.querySelectorAll<HTMLInputElement>("[data-cle]")];
const choisis = new Set(cases.filter((c) => c.checked).map((c) => c.dataset.cle as ServiceId));
const profils = [...document.querySelectorAll<HTMLInputElement>("[data-profil]")];
let pro = false;
const recap = document.querySelector<HTMLElement>("[data-recap]")!;
const euros = (n: number) => `${n.toLocaleString("fr-BE").replace(/\s/g, "\u00a0")}\u00a0€`;

const taille = () => {
  const id = document.querySelector<HTMLInputElement>("[data-taille]:checked")!.value;
  return tailles.find((t) => t.id === id)!;
};
const montant = (s: ServiceId) => {
  const n = prix[s][taille().id];
  return pro ? horsTva(n) : n;
};

const afficher = () => {
  cases.forEach((c) => (c.checked = choisis.has(c.dataset.cle as ServiceId)));
  profils.forEach((p) => (p.checked = (p.value === "pro") === pro));
  document
    .querySelectorAll<HTMLElement>("[data-prix]")
    .forEach((p) => (p.textContent = euros(montant(p.dataset.prix as ServiceId))));

  const liste = ordre.filter((s) => choisis.has(s));
  const tout = liste.length === ordre.length;
  const phrase = tout ? formule.nom : liste.map((s) => noms[s]).join(" + ");
  document
    .querySelectorAll("[data-quoi]")
    .forEach(
      (e) =>
        (e.textContent = liste.length
          ? `${phrase[0].toUpperCase()}${phrase.slice(1)}, pour ${taille().pour}`
          : "Choisissez un service pour voir le prix de départ"),
    );
  const somme = liste.reduce((t, s) => t + montant(s), 0);
  document.querySelectorAll("[data-somme]").forEach((e) => (e.textContent = liste.length ? `dès ${euros(somme)}` : ""));
  document
    .querySelectorAll("[data-tva]")
    .forEach((e) => (e.textContent = liste.length ? (pro ? "hors TVA" : "TVA comprise") : ""));
  document.querySelectorAll<HTMLElement>("[data-tout]").forEach((b) => (b.hidden = tout));

  recap.dataset.nombre = String(liste.length);
  recap.querySelectorAll<HTMLElement>("[data-pend]").forEach((p) => {
    const rang = liste.indexOf(p.dataset.pend as ServiceId);
    p.hidden = rang < 0;
    const k = rang - (liste.length - 1) / 2;
    p.style.setProperty("--k", String(k));
    p.style.setProperty("--k2", String(Math.abs(k)));
  });
  planifier();
};

cases.forEach((c) =>
  c.addEventListener("change", () => {
    const cle = c.dataset.cle as ServiceId;
    if (c.checked) choisis.add(cle);
    else choisis.delete(cle);
    afficher();
  }),
);
profils.forEach((p) =>
  p.addEventListener("change", () => {
    pro = p.value === "pro";
    afficher();
  }),
);
document.querySelectorAll("[data-taille]").forEach((t) => t.addEventListener("change", afficher));
document.querySelectorAll("[data-tout]").forEach((b) =>
  b.addEventListener("click", () => {
    ordre.forEach((s) => choisis.add(s));
    afficher();
  }),
);

const visite = document.querySelector<HTMLInputElement>("[data-visite]")!;
const dateDevis = document.querySelector<HTMLInputElement>('[name="date"]')!;
const limites = [...document.querySelectorAll<HTMLElement>("[data-limite]")];
const ecrire = (texte: string) => limites.forEach((l) => (l.textContent = texte));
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

// Planned backwards from the visit: the last step ends on the working day before it.
function planifier() {
  const liste = ordre.filter((s) => choisis.has(s));
  document
    .querySelectorAll<HTMLElement>("[data-etape]")
    .forEach((e) => (e.hidden = e.dataset.etape !== "rapport" && !choisis.has(e.dataset.etape as ServiceId)));
  if (!visite.value || !liste.length) return void ecrire("choisissez une date");
  let fin = veille(new Date(`${visite.value}T12:00`));
  document.querySelector("[data-etape=rapport] [data-quand]")!.textContent = jour(fin);
  let debut = fin;
  for (const s of [...liste].reverse()) {
    debut = fin;
    for (let n = jours[s][taille().id]; n > 1; n--) debut = veille(debut);
    const quand = document.querySelector(`[data-etape=${s}] [data-quand]`)!;
    const court = debut.toLocaleDateString("fr-BE", { weekday: "short", day: "numeric" });
    quand.textContent = debut.getTime() === fin.getTime() ? jour(fin) : `${court} au ${jour(fin)}`;
    fin = veille(debut);
  }
  ecrire(
    debut < aujourdhui
      ? "c'est court, appelez-nous"
      : debut.toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" }),
  );
}

const defaut = new Date(aujourdhui);
defaut.setDate(defaut.getDate() + 21 + ((6 - defaut.getDay() + 7) % 7));
visite.min = iso(aujourdhui);
visite.value = iso(defaut);
visite.addEventListener("input", () => {
  dateDevis.value = visite.value;
  planifier();
});
afficher();
