// Umami events of the Trousso pages (nothing happens while Umami is not loaded). Every event carries `langue`;
// Umami adds the page address. No event carries what a visitor typed, except a postal code.
//
//   clic-telephone | clic-whatsapp | clic-email   { emplacement }   the contact links
//   clic-devis          { emplacement }   a link to the quote form (#contact)
//   clic-situation      { situation }     "Vous venez pour": estate, end of tenancy, agencies
//   debut-formulaire    { }               first field of the quote form touched (once per page)
//   envoi-formulaire    { services, photos, date }   quote request accepted by the server
//   erreur-formulaire   { raison }        a field to correct (its name), "limite" or "panne"
//   hors-zone           { code }          a commune outside the area typed in the form (postal code or "autre")
//   ouverture-faq       { question }      an answer opened
//   telechargement-pdf  { document }      the PDF of a legal text
//   changement-langue   { vers }          the language switcher
//
// `emplacement` is where the link sits: entete, barre-mobile, pied, or the id of its section (haut, offre, date,
// cles, questions, contact…), "article" in a blog post. A data-zone attribute on an ancestor overrides it.

type Umami = { track: (event: string, data?: Record<string, string>) => void };
const umami = () => (window as unknown as { umami?: Umami }).umami;
const langue = document.documentElement.lang.slice(0, 2);

export function suivre(evenement: string, donnees: Record<string, string> = {}) {
  const payload = { ...donnees, langue };
  if (umami()) umami()!.track(evenement, payload);
  else window.addEventListener("load", () => umami()?.track(evenement, payload), { once: true });
}

const emplacement = (el: Element) =>
  el.closest<HTMLElement>("[data-zone]")?.dataset.zone ??
  (el.closest(".flottant")
    ? "barre-mobile"
    : el.closest("header")
      ? "entete"
      : el.closest("footer")
        ? "pied"
        : (el.closest("section[id]")?.id ?? (el.closest("article") ? "article" : "page")));

const evenementDuLien = (lien: HTMLAnchorElement): string | undefined => {
  const href = lien.getAttribute("href") ?? "";
  if (href.startsWith("tel:")) return "clic-telephone";
  if (href.includes("wa.me/")) return "clic-whatsapp";
  if (href.startsWith("mailto:")) return "clic-email";
  if (new URL(lien.href).hash === "#contact") return "clic-devis";
};

document.addEventListener("click", (e) => {
  const lien = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
  if (!lien) return;
  if (lien.closest(".pour-qui"))
    return suivre("clic-situation", { situation: lien.querySelector("strong")?.textContent?.trim() ?? "" });
  if (lien.hasAttribute("hreflang") && lien.closest(".langues, .langues-menu"))
    return suivre("changement-langue", { vers: lien.getAttribute("hreflang")!.slice(0, 2) });
  if (lien.hasAttribute("download") && lien.pathname.endsWith(".pdf"))
    return suivre("telechargement-pdf", {
      document: lien.pathname
        .split("/")
        .pop()!
        .replace(/\.pdf$/, ""),
    });
  const evenement = evenementDuLien(lien);
  if (evenement) suivre(evenement, { emplacement: emplacement(lien) });
});

// The click on a closed answer's summary, not the toggle event: the first answer starts open, and its toggle would
// count a visit as a question.
document.addEventListener("click", (e) => {
  const resume = (e.target as Element).closest?.("details[name=faq] > summary");
  const details = resume?.parentElement as HTMLDetailsElement | undefined;
  if (details && !details.open) suivre("ouverture-faq", { question: resume!.textContent?.trim() ?? "" });
});

const formulaire = document.querySelector<HTMLFormElement>("#contact form");
formulaire?.addEventListener("focusin", () => suivre("debut-formulaire"), { once: true });
