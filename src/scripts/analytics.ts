// Umami events (no-op when Umami is not loaded). Every event carries the page language.
//   clic-telephone | clic-whatsapp | clic-email | clic-devis   { emplacement, langue }
//       emplacement: data-zone of the closest ancestor (header, hero, cta, flottant, footer…)
//   envoi-formulaire   { service, langue }    contact form sent successfully
//   ouverture-faq      { question, langue }   an FAQ answer was opened
// Umami adds the page URL to every event.

type Umami = { track: (event: string, data?: Record<string, string>) => void };
const umami = () => (window as unknown as { umami?: Umami }).umami;
const langue = document.documentElement.lang;

const track = (event: string, data: Record<string, string>) => {
  const payload = { ...data, langue };
  if (umami()) umami()!.track(event, payload);
  else window.addEventListener("load", () => umami()?.track(event, payload), { once: true });
};

const linkEvent = (link: HTMLAnchorElement): string | undefined => {
  const href = link.getAttribute("href") ?? "";
  if (href.startsWith("tel:")) return "clic-telephone";
  if (href.includes("wa.me/")) return "clic-whatsapp";
  if (href.startsWith("mailto:")) return "clic-email";
  if (link.dataset.quote !== undefined || /\/contact$/.test(new URL(link.href).pathname)) return "clic-devis";
};

document.addEventListener("click", (e) => {
  const link = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
  if (!link) return;
  const event = linkEvent(link);
  if (!event) return;
  track(event, { emplacement: link.closest<HTMLElement>("[data-zone]")?.dataset.zone ?? "contenu" });
});

const sent = document.querySelector<HTMLElement>("[data-form-sent]");
if (sent) track("envoi-formulaire", { service: sent.dataset.formSent! });

document.querySelectorAll<HTMLDetailsElement>(".faq details").forEach((details) =>
  details.addEventListener("toggle", () => {
    const question = details.querySelector("summary")?.textContent?.trim();
    if (details.open && question) track("ouverture-faq", { question });
  }),
);
