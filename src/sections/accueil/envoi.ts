// Sends the quote form to the `devis` action. Photos are shrunk in the browser first: a phone photo of 4 to 8 MB
// becomes a JPEG of a few hundred KB, enough to judge the work, and the request stays small.
import { actions, isInputError } from "astro:actions";
import { messages as m } from "./messages";
import { suivre } from "./mesure";

const COTE_MAX = 1600;
const QUALITE = 0.8;
const OCTETS_MAX = 3 * 1024 * 1024;

async function reduire(photo: File): Promise<Blob | null> {
  try {
    const image = await createImageBitmap(photo, { imageOrientation: "from-image" });
    const echelle = Math.min(1, COTE_MAX / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * echelle);
    canvas.height = Math.round(image.height * echelle);
    canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", QUALITE));
    if (blob) return blob;
  } catch {
    // A format the browser cannot draw: the original goes if it is small enough.
  }
  return photo.size <= OCTETS_MAX ? photo : null;
}

/** Sends the form. Returns null when it went through, otherwise the message to show and the field to focus. */
export async function envoyer(form: HTMLFormElement): Promise<{ texte: string; champ?: string } | null> {
  const donnees = new FormData(form);
  const photos = donnees.getAll("photos").filter((p): p is File => p instanceof File && p.size > 0);
  donnees.delete("photos");
  for (const [i, photo] of photos.entries()) {
    const reduite = await reduire(photo);
    if (!reduite) return { texte: m.champs.photos };
    donnees.append("photos", reduite, `photo-${i + 1}.jpg`);
  }

  const { error } = await actions.devis(donnees);
  if (!error) {
    suivre("envoi-formulaire", {
      services: donnees.getAll("services").join("+"),
      photos: String(photos.length),
      date: donnees.get("date") ? "oui" : "non",
    });
    return null;
  }
  if (isInputError(error)) {
    const champ = Object.keys(error.fields)[0];
    suivre("erreur-formulaire", { raison: champ });
    return { texte: m.champs[champ] ?? m.champs.joindre, champ };
  }
  const limite = error.code === "TOO_MANY_REQUESTS";
  suivre("erreur-formulaire", { raison: limite ? "limite" : "panne" });
  return { texte: limite ? m.limite : m.panne };
}
