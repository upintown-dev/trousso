// Rate limits for the quote form, kept in the server's memory (one container; a restart empties them).
// Each request sends up to two e-mails from Trousso's domain: without limits, a robot could send thousands of
// confirmations to addresses it chooses, and get the domain flagged as a spammer or the Resend account suspended.

const HEURE = 60 * 60 * 1000;
const JOUR = 24 * HEURE;

const regles = {
  // One visitor (IP address): a request, a correction, a second property, with room to spare.
  ip: { max: 5, fenetre: HEURE },
  // One address receiving the confirmation, whichever IP the requests come from.
  email: { max: 3, fenetre: JOUR },
  // The whole site, a last guard for the Resend quota if a robot rotates addresses.
  site: { max: 30, fenetre: HEURE },
};

const traces = new Map<string, number[]>();

const recents = (cle: string, fenetre: number, maintenant: number) =>
  (traces.get(cle) ?? []).filter((t) => maintenant - t < fenetre);

// The visitor's address: the proxy in front of the server (Coolify) appends it last to X-Forwarded-For.
// Earlier entries come from the client and can be forged, so they are ignored.
export function adresseIp(request: Request, clientAddress?: string) {
  const relais = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  return relais || clientAddress || "inconnue";
}

/** Records the request and says whether it may be sent. A refused request is not counted. */
export function limite(request: Request, clientAddress: string | undefined, email: string | null) {
  const maintenant = Date.now();
  const cles: [string, { max: number; fenetre: number }][] = [
    [`ip:${adresseIp(request, clientAddress)}`, regles.ip],
    ["site", regles.site],
  ];
  if (email) cles.push([`email:${email.toLowerCase()}`, regles.email]);

  const listes = cles.map(([cle, r]) => [cle, recents(cle, r.fenetre, maintenant), r.max] as const);
  if (listes.some(([, liste, max]) => liste.length >= max)) return false;
  for (const [cle, liste] of listes) traces.set(cle, [...liste, maintenant]);

  // Forget the keys whose requests have all expired, so the map does not grow forever.
  if (traces.size > 5000)
    for (const [cle, liste] of traces) if (liste.every((t) => maintenant - t >= JOUR)) traces.delete(cle);
  return true;
}
